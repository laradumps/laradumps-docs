import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = process.argv[2] ?? 'http://localhost:8077';
const only = process.argv.slice(3);
const out = join(dirname(fileURLToPath(import.meta.url)), '../docs/public/demo');
const APP = process.env.LARADUMPS_BIN ?? '/Applications/LaraDumps.app/Contents/MacOS/LaraDumps';
const CHROME = process.env.CHROME_BIN ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const CDP = 9345;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const portBusy = (port) =>
    new Promise((done) => {
        const socket = net.connect(port, '127.0.0.1');
        socket.once('connect', () => (socket.destroy(), done(true)));
        socket.once('error', () => done(false));
    });

const session = async (bin, args, isPage, size, work) => {
    const profile = mkdtempSync(join(tmpdir(), 'ld-docs-demo-'));
    const child = spawn(bin, [...args, `--user-data-dir=${profile}`, `--remote-debugging-port=${CDP}`], {
        stdio: 'ignore',
        env: { ...process.env, XDG_CONFIG_HOME: profile }
    });
    let ws;
    try {
        let page;
        for (let tries = 0; tries < 100 && !page; tries++) {
            await sleep(300);
            page = await fetch(`http://127.0.0.1:${CDP}/json/list`).then((r) => r.json()).then((list) => list.find(isPage)).catch(() => null);
        }
        if (!page) throw new Error(`${bin} did not start`);
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((done) => (ws.onopen = done));
        let id = 0;
        const pending = new Map();
        ws.onmessage = (event) => {
            const msg = JSON.parse(event.data);
            const call = pending.get(msg.id);
            if (!call) return;
            pending.delete(msg.id);
            msg.error ? call.fail(new Error(msg.error.message)) : call.done(msg.result);
        };
        const send = (method, params = {}) =>
            new Promise((done, fail) => {
                pending.set(++id, { done, fail });
                ws.send(JSON.stringify({ id, method, params }));
            });
        const evaluate = async (expression) => {
            const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
            if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
            return result.value;
        };
        const shoot = async (name) => {
            if (only.length && !only.some((prefix) => name.startsWith(prefix))) return;
            const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 85 });
            writeFileSync(join(out, `${name}.webp`), Buffer.from(data, 'base64'));
            console.log(name);
        };
        await send('Page.enable');
        await send('Emulation.setDeviceMetricsOverride', { ...size, deviceScaleFactor: 2, mobile: false });
        await work({ send, evaluate, shoot });
    } finally {
        ws?.close();
        child.kill('SIGTERM');
        await sleep(1500);
        rmSync(profile, { recursive: true, force: true });
    }
};

const captureLens = async ({ send, evaluate, shoot }) => {
    const LENS = `document.querySelector('laradumps-lens').shadowRoot`;
    const click = async (selector, text) => {
        await evaluate(`(() => {
            const el = [...${LENS}.querySelectorAll(${JSON.stringify(selector)})].find((e) => e.textContent.includes(${JSON.stringify(text)}));
            if (!el) throw new Error(${JSON.stringify(`${text} not found in Lens`)});
            el.click();
        })()`);
        await sleep(500);
    };
    const tab = (name) => click('[data-lens-part="tab"]', name);

    for (const theme of ['dark', 'light']) {
        await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
        await send('Page.navigate', { url: `${origin}/sign-in` });
        await sleep(1500);
        await evaluate(`localStorage.setItem('laradumps.lens', JSON.stringify({ height: 390 }))`);
        await send('Page.navigate', { url: `${origin}/checkout` });
        await sleep(1500);
        const button = await evaluate(`(({ x, y, width, height }) => ({ x: x + width / 2, y: y + height / 2 }))(document.querySelector('.summary button').getBoundingClientRect())`);
        for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, ...button, button: 'left', clickCount: 1 });
        await sleep(800);
        await evaluate(`${LENS}.querySelector('.lens-pill-btn').click()`);
        await sleep(2000);

        await tab('Home');
        await shoot(`lens-home-${theme}`);
        await tab('Timeline');
        await shoot(`lens-timeline-${theme}`);
        await tab('Queries');
        await click('[data-lens-part="query"] > button', 'order_items');
        await click('button', 'Run EXPLAIN');
        await evaluate(`${LENS}.querySelector('[data-lens-part="query"] > [aria-expanded="true"]').parentElement.previousElementSibling.scrollIntoView()`);
        await sleep(300);
        await shoot(`lens-queries-${theme}`);
        await tab('Livewire');
        await click('[data-lens-part="component-tree"]', 'checkout-summary');
        await shoot(`lens-livewire-${theme}`);

        await evaluate(`(() => {
            const form = Object.assign(document.createElement('form'), { method: 'post', action: '/orders' });
            form.append(Object.assign(document.createElement('input'), { name: '_token', value: document.querySelector('[data-csrf]').dataset.csrf }));
            document.body.append(form);
            form.submit();
        })()`);
        await sleep(2500);
        await tab('Brain');
        await evaluate(`${LENS}.querySelector('.ld-brain-row').click()`);
        await sleep(500);
        await shoot(`lens-brain-${theme}`);
    }
};

const captureApp = async ({ send, evaluate, shoot }) => {
    await evaluate(`localStorage.setItem('laradumps.onboarding', 'done')`);
    await send('Page.reload');
    await sleep(2000);
    const signIn = await fetch(`${origin}/sign-in`, { redirect: 'manual' });
    const cookie = signIn.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
    await fetch(`${origin}/checkout`, { headers: { cookie } });
    await sleep(2000);
    for (const [variant, theme] of [['dark', 'laradumps'], ['light', 'laradumps-light']]) {
        await evaluate(`[document.documentElement, ...document.querySelectorAll('[data-theme]')].forEach((el) => el.setAttribute('data-theme', ${JSON.stringify(theme)}))`);
        await evaluate(`document.querySelectorAll('body > canvas').forEach((c) => c.remove())`);
        await sleep(600);
        await shoot(`app-home-${variant}`);
    }
};

if (await portBusy(9191)) {
    console.error('Port 9191 is in use: quit LaraDumps before capturing.');
    process.exit(1);
}
mkdirSync(out, { recursive: true });
await session(CHROME, ['--headless=new', '--no-first-run', '--hide-scrollbars', 'about:blank'], (t) => t.type === 'page', { width: 1080, height: 660 }, captureLens);
if (!only.length || only.some((prefix) => prefix.startsWith('app'))) await session(APP, ['--host-resolver-rules=MAP *.github.com ~NOTFOUND, MAP github.com ~NOTFOUND'], (t) => t.type === 'page' && t.url.includes('index.html'), { width: 1080, height: 600 }, captureApp);
