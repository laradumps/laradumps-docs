import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = process.env.LARADUMPS_BIN ?? '/Applications/LaraDumps.app/Contents/MacOS/LaraDumps';
const docs = join(dirname(fileURLToPath(import.meta.url)), '../docs');
const out = join(docs, 'public/demo');
const PORT = 9391;
const CDP = 9345;
const SIZE = { width: 1080, height: 600 };
const THEMES = { dark: 'laradumps', light: 'laradumps-light' };
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const YAML = `version: 4
app:
  port: ${PORT}
  observers:
    queries: true
    brain: true
    logs:
      enabled: true
      info: true
      warning: true
      error: true
lens:
  enabled: true
`;

const root = mkdtempSync(join(tmpdir(), 'ld-docs-app-'));
const profile = join(root, 'profile');
mkdirSync(join(root, 'laradumps'), { recursive: true });
const project = (name) => {
    const path = join(root, name);
    mkdirSync(path, { recursive: true });
    writeFileSync(join(path, 'laradumps.yaml'), YAML);
    return path;
};

let clock = 0;
const item = (type, body, { file = 'app/Http/Controllers/CheckoutController.php', line = 26, ...ui } = {}) => ({
    id: randomUUID(),
    type,
    trace: 'request-1',
    at: Date.now() + clock++,
    src: { file, line, fn: 'show' },
    ui: { screen: 'home', ...ui },
    body
});
const array = (entries) => ({ ld: { t: 'a', n: entries.length, k: entries } });
const dump = (value, name, ui) => item('dump', { dump: value, variable_type: typeof value === 'string' ? 'string' : 'array', variable_name: name }, ui);
const query = (sql, time, line) =>
    item('queries', { driver: 'mysql', database: 'acme', query: { sql, bindings: [], time, connectionName: 'mysql' }, origin: 'http', uri: 'checkout', method: 'GET', time }, { screen: 'queries', line });
const log = (level, message, context, line) => item('log', { level, message, context: [array(Object.entries(context)), randomUUID()] }, { screen: 'logs', line });
const brain = (type, className, status, at, line) =>
    item('brain', { className, run_workflow_id: 'workflow-1', payload: [array([['orderId', 8]]), randomUUID()], meta: type === 'workflow' ? { timestamp: at } : { microtime: at }, status, type }, { screen: 'brain', file: 'app/Http/Controllers/OrderController.php', line });
const placeOrder = () => {
    const start = Date.now() / 1000;
    const steps = [['CheckPayment', 0.012, 0.19], ['MarkOrderAsPaid', 0.19, 0.204], ['SendReceipt', 0.204, 0.342]];
    return [
        brain('workflow', 'App\\Brain\\Workflows\\PlaceOrder', 'Processing', start, 17),
        ...steps.flatMap(([name, from, to]) => [
            brain('action', `App\\Brain\\Actions\\${name}`, 'Processing', start + from, 17),
            brain('action', `App\\Brain\\Actions\\${name}`, 'Processed', start + to, 17)
        ]),
        brain('workflow', 'App\\Brain\\Workflows\\PlaceOrder', 'Processed', start + 0.35, 17)
    ];
};

const post = async (path, items) => {
    const response = await fetch(`http://127.0.0.1:${PORT}/v5/ingest`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ v: 5, client: 'laradumps-docs/1.0', project: { path }, items })
    });
    const { errors = [] } = await response.json();
    if (errors.length) throw new Error(JSON.stringify(errors));
    await sleep(500);
};

writeFileSync(join(root, 'laradumps/settings.json'), JSON.stringify({ server_ports: [PORT], mcp_port: 3993, check_for_updates: 'disabled' }));
const child = spawn(APP, [`--user-data-dir=${profile}`, `--remote-debugging-port=${CDP}`], { stdio: 'ignore', env: { ...process.env, XDG_CONFIG_HOME: root } });
let socket;
try {
    let page;
    for (let tries = 0; tries < 100 && !page; tries++) {
        await sleep(300);
        page = await fetch(`http://127.0.0.1:${CDP}/json/list`)
            .then((response) => response.json())
            .then((list) => list.find((target) => target.type === 'page' && target.url.includes('screen=default')))
            .catch(() => null);
    }
    if (!page) throw new Error(`${APP} did not start`);
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((done) => (socket.onopen = done));
    let id = 0;
    const pending = new Map();
    socket.onmessage = (event) => {
        const { id: key, result, error } = JSON.parse(event.data);
        const call = pending.get(key);
        pending.delete(key);
        if (call) error ? call.fail(new Error(error.message)) : call.done(result);
    };
    const send = (method, params = {}) =>
        new Promise((done, fail) => {
            pending.set(++id, { done, fail });
            socket.send(JSON.stringify({ id, method, params }));
        });
    const evaluate = async (expression) => {
        const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
        if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
        return result.value;
    };
    const find = (selector, text = '') =>
        `(() => { const el = [...document.querySelectorAll(${JSON.stringify(selector)})].find((e) => e.checkVisibility() && (e.textContent + ' ' + e.title + ' ' + e.ariaLabel).includes(${JSON.stringify(text)})); if (!el) throw new Error(${JSON.stringify(`${selector} ${text} not found`)}); return el; })()`;
    const click = async (selector, text) => {
        await evaluate(`${find(selector, text)}.click()`);
        await sleep(400);
    };
    const boxes = {};
    const box = async (name, selector, text) => {
        const rect = await evaluate(`(({ x, y, width, height }) => ({ x, y, width, height }))(${find(selector, text)}.getBoundingClientRect())`);
        const percent = (value, total) => Number(((value / total) * 100).toFixed(2));
        boxes[name] = [percent(rect.x, SIZE.width), percent(rect.y, SIZE.height), percent(rect.width, SIZE.width), percent(rect.height, SIZE.height)];
    };
    const shoot = async (name) => {
        await evaluate(`document.activeElement?.blur()`);
        for (const [variant, theme] of Object.entries(THEMES)) {
            await evaluate(`[document.documentElement, ...document.querySelectorAll('[data-theme]')].forEach((el) => el.setAttribute('data-theme', ${JSON.stringify(theme)}))`);
            await evaluate(`document.querySelectorAll('body > canvas').forEach((canvas) => canvas.remove())`);
            await sleep(350);
            const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 82 });
            writeFileSync(join(out, `app-${name}-${variant}.webp`), Buffer.from(data, 'base64'));
        }
        console.log(name);
    };

    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { ...SIZE, deviceScaleFactor: 2, mobile: false });
    await evaluate(`localStorage.setItem('laradumps.onboarding', 'done')`);
    await send('Page.reload');
    await sleep(2500);

    const shop = project('acme-shop');
    const billing = project('billing-api');
    const warehouse = project('warehouse');

    await post(billing, [
        dump(array([['id', 314], ['customer', 'Ada Lovelace'], ['total', 199.9], ['status', 'open']]), '$invoice', { file: 'app/Jobs/SendInvoice.php', line: 21, label: 'invoice' })
    ]);
    await post(warehouse, [
        item('table', { name: 'stock', columns: ['sku', 'name', 'left'], rows: [['KB-01', 'Mechanical keyboard', 12], ['DM-02', 'Desk mat', 48], ['HB-03', 'USB-C hub', 0]] }, { file: 'app/Services/Stock.php', line: 40, label: 'stock' })
    ]);
    await sleep(1100);
    await post(billing, [
        dump('Invoice 314 sent to ada@example.com', null, { file: 'app/Jobs/SendInvoice.php', line: 27, color: 'green' })
    ]);
    await post(warehouse, [
        dump('USB-C hub is out of stock', null, { file: 'app/Services/Stock.php', line: 44, color: 'red' })
    ]);
    await post(shop, [
        dump(array([['id', 8], ['user_id', 1], ['status', 'paid'], ['total', 199.9], ['created_at', '2026-12-28 14:05:11']]), '$order', { label: 'order', line: 26 }),
        ...Array.from({ length: 8 }, (_, i) => query(`select * from \`order_items\` where \`order_id\` = ${i + 1}`, Number((1.1 + i / 10).toFixed(1)), 22)),
        query('select * from `orders` where `user_id` = 1', 2.4, 19),
        log('info', 'Payment checked', { order: 8, status: 'approved' }, 33),
        log('warning', 'Coupon expired yesterday', { coupon: 'BETA20' }, 35),
        log('error', 'Card was declined, trying the next one', { attempt: 1 }, 31),
        ...placeOrder()
    ]);
    await click('[data-ld-part="project-rail"] button', 'Acme');
    await click('[role="tab"]', 'Home');
    await sleep(1100);
    await post(shop, [item('table', { name: 'items', columns: ['name', 'price'], rows: [['Mechanical keyboard', 129.9], ['Desk mat', 29.9], ['USB-C hub', 40.1]] }, { label: 'items', line: 27 })]);
    await sleep(1100);
    await post(shop, [dump('Spent so far: 1599.2', null, { color: 'green', line: 28 })]);
    await shoot('home');

    for (const [name, title] of [['shop', 'Acme'], ['billing', 'Billing'], ['warehouse', 'Warehouse']]) await box(name, '[data-ld-part="project-rail"] button', title);
    for (const name of ['Home', 'Queries', 'Brain', 'Logs']) await box(name.toLowerCase(), '[role="tab"]', name);
    await box('green', '[data-ld-part="color-filter"] button', 'Green');

    for (const name of ['Queries', 'Brain', 'Logs']) {
        await click('[role="tab"]', name);
        if (name === 'Brain') await click('.ld-brain-row', 'PlaceOrder');
        await shoot(name.toLowerCase());
    }
    await click('[role="tab"]', 'Home');
    await click('[data-ld-part="color-filter"] button', 'Green');
    await shoot('green');
    await click('[data-ld-part="color-filter"] button', 'Green');
    for (const [name, title] of [['billing', 'Billing'], ['warehouse', 'Warehouse']]) {
        await click('[data-ld-part="project-rail"] button', title);
        await shoot(name);
    }

    writeFileSync(join(docs, '.vitepress/theme/app-preview.json'), `${JSON.stringify(boxes, null, 2)}\n`);
    console.log(boxes);
} finally {
    socket?.close();
    child.kill('SIGTERM');
    await sleep(1500);
    rmSync(root, { recursive: true, force: true });
}
