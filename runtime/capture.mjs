import { execFile, spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import net from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const here = dirname(fileURLToPath(import.meta.url));
const BIN = process.env.LARADUMPS_BIN ?? '/Applications/LaraDumps.app/Contents/MacOS/LaraDumps';
const autoload = resolve(here, process.env.LARADUMPS_CORE ?? '../../laradumps-core', 'vendor/autoload.php');
const laravel = process.env.LARADUMPS_LARAVEL && resolve(process.env.LARADUMPS_LARAVEL);
const examples = join(here, 'examples');
const out = join(here, '../docs/public/runtime');
const only = process.argv[2];
const THEMES = { dark: 'laradumps', light: 'laradumps-light' };
const CDP = 9344;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const run = promisify(execFile);

const portBusy = (port) =>
    new Promise((done) => {
        const socket = net.connect(port, '127.0.0.1');
        socket.once('connect', () => (socket.destroy(), done(true)));
        socket.once('error', () => done(false));
    });

if (await portBusy(9191)) {
    console.error('Port 9191 is in use: quit LaraDumps before capturing.');
    process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), 'ld-docs-app-'));
const project = mkdtempSync(join(tmpdir(), 'ld-docs-project-'));
writeFileSync(join(project, 'laradumps.yaml'), 'app:\n  host: 127.0.0.1\n  port: 9191\n');

const app = spawn(BIN, [`--user-data-dir=${profile}`, `--remote-debugging-port=${CDP}`], {
    stdio: 'ignore',
    env: { ...process.env, XDG_CONFIG_HOME: profile }
});

let id = 0;
const pending = new Map();
let ws;
const send = (method, params = {}) =>
    new Promise((done, fail) => {
        pending.set(++id, { done, fail });
        ws.send(JSON.stringify({ id, method, params }));
    });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

const connect = async () => {
    for (let tries = 0; tries < 100; tries++) {
        try {
            const page = (await (await fetch(`http://127.0.0.1:${CDP}/json/list`)).json()).find((t) => t.type === 'page' && t.url.includes('index.html'));
            if (page && (await portBusy(9191))) return page;
        } catch {}
        await sleep(300);
    }
    throw new Error('LaraDumps did not start');
};

const DUMPS = '[data-ld-part="dumps"] [data-ld-part="dump"]';

try {
    ws = new WebSocket((await connect()).webSocketDebuggerUrl);
    await new Promise((done) => (ws.onopen = done));
    ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        const call = pending.get(msg.id);
        if (!call) return;
        pending.delete(msg.id);
        msg.error ? call.fail(new Error(msg.error.message)) : call.done(msg.result);
    };
    await send('Emulation.setDeviceMetricsOverride', { width: 720, height: 1000, deviceScaleFactor: 2, mobile: false });
    await sleep(1500);
    mkdirSync(out, { recursive: true });

    const list = (dir, prefix) => readdirSync(join(examples, dir)).filter((f) => f.endsWith('.php') && !f.endsWith('.setup.php')).map((file) => ({ dir, file, name: prefix + file.replace(/\.php$/, '') }));
    if (!laravel) console.log('LARADUMPS_LARAVEL not set: skipping the Laravel examples.');
    const names = [...list('', ''), ...(laravel ? list('laravel', 'laravel-') : [])].filter((e) => !only || e.name === only);
    for (const { dir, file, name } of names) {
        await evaluate(`[...document.querySelectorAll('button')].find((b) => /clear/i.test(b.title + ' ' + (b.getAttribute('aria-label') ?? '')))?.click()`);
        await sleep(400);
        if (await evaluate(`document.querySelectorAll(${JSON.stringify(DUMPS)}).length`)) throw new Error('could not clear the app');

        const setup = join(examples, dir, file.replace(/\.php$/, '.setup.php'));
        writeFileSync(join(project, file), '<?php ' + readFileSync(join(examples, dir, file), 'utf8'));
        const req = (p) => `require ${JSON.stringify(p)};`;
        const body = [...(existsSync(setup) ? [setup] : []), join(project, file)].map(req).join(' ');
        const code = dir === 'laravel'
            ? `${req(join(laravel, 'vendor/autoload.php'))} $app = require ${JSON.stringify(join(laravel, 'bootstrap/app.php'))}; $app->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap(); class_alias(App\\Models\\User::class, 'User'); ${body} $app->terminate();`
            : `${req(autoload)} ${body}`;
        await run('php', ['-r', code], { cwd: dir === 'laravel' ? laravel : project });
        await sleep(1200);

        for (const [variant, theme] of Object.entries(THEMES)) {
            await evaluate(`[document.documentElement, ...document.querySelectorAll('[data-theme]')].forEach((el) => el.setAttribute('data-theme', ${JSON.stringify(theme)}))`);
            await evaluate(`document.querySelectorAll('body > canvas').forEach((c) => c.remove())`);
            await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 700, y: 995 });
            await sleep(400);
            const box = await evaluate(`(() => {
                const rows = [...document.querySelectorAll(${JSON.stringify(DUMPS)})];
                if (!rows.length) return null;
                const rects = rows.map((row) => row.getBoundingClientRect());
                const top = Math.min(...rects.map((r) => r.top)), bottom = Math.max(...rects.map((r) => r.bottom));
                return { x: 0, y: top, width: document.documentElement.clientWidth, height: bottom - top, count: rows.length };
            })()`);
            if (!box) throw new Error(`${name}: no dump reached the app`);
            const shot = await send('Page.captureScreenshot', { format: 'png', clip: { ...box, scale: 1 } });
            writeFileSync(join(out, `${name}-${variant}.png`), Buffer.from(shot.data, 'base64'));
            if (variant === 'dark') console.log(`${name}: ${box.count} dump(s)`);
        }
    }
} finally {
    ws?.close();
    app.kill('SIGTERM');
    await sleep(1500);
    rmSync(profile, { recursive: true, force: true });
    rmSync(project, { recursive: true, force: true });
}
