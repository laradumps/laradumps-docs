<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import HomeFooter from './HomeFooter.vue'
import ToolLogo from './ToolLogo.vue'

const reviewed = { iso: '2026-12-23', label: '23 December 2026' }
const maxPicked = 4
const ours = 7
const tools = ['Telescope', 'Debugbar', 'Ray', 'Clockwork', 'Herd Pro', 'EnvKit', 'Buggregator', 'LaraDumps']

const yes = (note = '') => ({ kind: 'yes', note })
const optIn = (note = '') => ({ kind: 'opt-in', note })
const no = (note = '') => ({ kind: 'no', note })
const text = (note) => ({ kind: 'text', note })
const words = { yes: 'Yes', 'opt-in': 'Off until you turn it on', no: 'No, or not in its docs' }

const groups = [
  {
    title: 'Where you read it',
    rows: [
      { feature: 'Inside the page', cells: [no(), yes(), no(), optIn('Toolbar, after adding a script'), no(), no(), no(), yes('Lens')] },
      { feature: 'Desktop app', cells: [no(), no(), yes(), no(), yes(), yes(), no(), yes()] },
      { feature: 'Browser page of its own', cells: [yes('/telescope'), no(), no(), yes('/clockwork, or browser dev tools'), no(), no(), yes('Its own web page'), yes('Lens in a tab')] },
      { feature: 'Output from a remote server', cells: [yes('Dashboard on that server'), no('Local use only'), yes('SSH in the app'), optIn('With its password turned on'), no(), no(), yes('Runs on a server too'), yes('SSH tunnel to the app')] },
    ],
  },
  {
    title: 'What it records in Laravel',
    rows: [
      { feature: 'Dumps', cells: [yes('dump(), with its tab open'), yes('debug()'), yes('ray(), dump() and dd()'), yes('clock()'), yes('dump() and dd()'), yes('dump() and dd()'), yes('dump() and ray()'), yes('ds()')] },
      { feature: 'SQL queries', cells: [yes(), yes(), optIn(), yes(), yes(), yes(), optIn('From Sentry traces'), yes()] },
      { feature: 'Repeated queries', cells: [no(), yes('Duplicates'), optIn('Duplicates'), optIn('N+1'), yes('N+1 and duplicates'), yes('N+1'), optIn('N+1, from Sentry traces'), yes('N+1 and duplicates')] },
      { feature: 'EXPLAIN for a query', cells: [no(), yes(), no(), no(), no(), no(), no(), yes()] },
      { feature: 'Logs', cells: [yes('Errors and above'), yes(), yes(), yes(), yes(), yes('Log files'), yes('From Monolog'), yes()] },
      { feature: 'Exceptions', cells: [yes(), yes(), yes(), yes('With the log entry'), yes('As logged errors'), no(), yes('From the Sentry SDK'), yes('With the log entry')] },
      { feature: 'Jobs', cells: [yes(), yes(), optIn(), yes(), yes(), yes(), optIn('From Sentry traces'), yes()] },
      { feature: 'Mail', cells: [yes(), yes(), yes('From the log mailer'), yes(), yes('Local mail server'), yes('Local mail server'), yes('Local mail server'), yes()] },
      { feature: 'Outgoing HTTP calls', cells: [yes(), yes(), optIn(), yes(), yes(), yes(), yes('Through its proxy'), yes()] },
      { feature: 'Cache', cells: [yes(), yes(), optIn(), yes(), yes(), yes(), optIn('From Sentry traces'), optIn()] },
      { feature: 'Events', cells: [yes(), optIn(), optIn(), yes(), no(), yes(), optIn('With ray()'), optIn()] },
      { feature: 'Views', cells: [yes(), yes(), optIn(), yes(), no(), yes(), optIn('From Sentry traces'), optIn()] },
      { feature: 'Gates and policies', cells: [yes(), yes(), no(), no(), no(), no(), no(), optIn()] },
      { feature: 'Livewire components', cells: [no(), yes(), no(), no(), no(), no(), no(), yes()] },
      { feature: 'Inertia visits', cells: [no(), yes(), no(), no(), no(), no(), no(), yes()] },
      { feature: 'Timeline of the request', cells: [no(), yes(), no(), yes(), no(), no(), optIn('From Sentry traces'), yes()] },
    ],
  },
  {
    title: 'While you debug',
    rows: [
      { feature: 'Pause the code at a line', cells: [no(), no(), yes('ray()->pause()'), no(), no(), no(), no(), yes('ds()->pause()')] },
      { feature: 'Xdebug steps in the app', cells: [no(), no(), no(), no('Reads Xdebug profiles only'), no('Turns Xdebug on for your editor'), no('Turns Xdebug on per request'), optIn('In the browser'), yes()] },
      { feature: 'MCP server for AI agents', cells: [no(), no(), yes(), no(), yes(), yes(), optIn(), yes()] },
      { feature: 'Outside Laravel', cells: [no(), yes('As PHP Debug Bar'), yes('Many languages'), yes('Symfony, Slim and plain PHP'), no(), yes('Symfony'), yes('Many languages'), yes('PHP, JavaScript and Go')] },
    ],
  },
  {
    title: 'Data, licence and price',
    rows: [
      { feature: 'Where records are kept', cells: [text('Tables in your database, until you prune them'), text('Files in the storage folder'), text('Sent to the desktop app'), text('Files in the storage folder, for 7 days'), text('In its window, until the next request'), text('Shown in the app'), text('In memory, or in a database file you choose'), text('Files on your machine, for 10 minutes')] },
      { feature: 'Licence', cells: [text('MIT'), text('MIT'), text('Commercial app'), text('MIT'), text('Commercial app'), text('Closed source'), text('MIT'), text('MIT')] },
      { feature: 'Price', cells: [text('Free'), text('Free'), text('Paid licence. The trial sends 20 messages per session'), text('Free'), text('$99 for a one-year licence, after a free trial'), text('Free'), text('Free'), text('Free')] },
    ],
  },
]

const places = [
  { id: 'page', title: 'Inside the page you are building', tools: ['LaraDumps', 'Debugbar', 'Clockwork'] },
  { id: 'app', title: 'In a desktop app', tools: ['LaraDumps', 'Ray', 'Herd Pro', 'EnvKit'] },
  { id: 'tab', title: 'On a browser page of its own', tools: ['LaraDumps', 'Telescope', 'Clockwork', 'Buggregator'] },
]

const fits = [
  { tool: 'LaraDumps', title: 'LaraDumps', body: 'You want the details of each request inside the page and your own dumps in a desktop app, free and from one package.' },
  { tool: 'Telescope', title: 'Laravel Telescope', body: 'You want a record of everything the app did, made by the Laravel team, and you are fine with keeping it in your database.' },
  { tool: 'Debugbar', title: 'Laravel Debugbar', body: 'You want one Composer package and a bar on every page, with most collectors already on.' },
  { tool: 'Ray', title: 'Spatie Ray', body: 'You move between languages and frameworks and want the same calls and the same app in all of them.' },
  { tool: 'Clockwork', title: 'Clockwork', body: 'You like working in the browser dev tools and want seven days of requests with a timeline.' },
  { tool: 'Herd Pro', title: 'Laravel Herd Pro', body: 'You already serve your sites with Herd and want dumps, queries and mail in the same app.' },
  { tool: 'EnvKit', title: 'EnvKit', body: 'You want one free app that runs the web server, PHP and databases and also shows dumps and queries.' },
  { tool: 'Buggregator', title: 'Buggregator', body: 'You have several apps, in any language, and want their errors, mail, logs and dumps on one page.' },
]

const better = [
  { title: 'Telescope, for a long history', body: 'It keeps every record until you prune it. Lens drops records after 10 minutes, or after 7 days with History on.' },
  { title: 'Telescope, on a shared server', body: 'Its dashboard can open outside your machine behind an authorization gate. Lens answers only on local hosts.' },
  { title: 'Debugbar, for cache, views, models and gates', body: 'It collects them from the first request. In Lens you turn each one on.' },
  { title: 'Spatie Ray, beyond PHP, JavaScript and Go', body: 'Its docs also cover Python, Ruby, Rust, Dart and Bash, plus WordPress, Craft, Drupal and Yii.' },
  { title: 'Herd Pro or EnvKit, for the whole local setup', body: 'They also run PHP, databases and local domains. LaraDumps only debugs, so you bring your own server.' },
  { title: 'Buggregator, for a team or many services', body: 'It can run on a shared server and take data from any language through the Sentry SDK, mail and plain HTTP.' },
  { title: 'Any of them, if you need a finished release today', body: 'LaraDumps 5 is a release candidate. Its macOS app is not signed with an Apple certificate, so you approve the first launch by hand.' },
  { title: 'None of them, for production errors', body: 'These are development tools. Watching a live app for errors is a different job and needs a monitoring service.' },
]

const sources = [
  { title: 'LaraDumps', links: [['Lens', '/debug/lens'], ['Configuration', '/get-started/configuration'], ['SSH', '/get-started/ssh'], ['MCP server', '/debug/mcp-server'], ['Xdebug', '/debug/xdebug']] },
  { title: 'Laravel Telescope', links: [['Laravel docs', 'https://laravel.com/docs/12.x/telescope'], ['Default config', 'https://github.com/laravel/telescope/blob/HEAD/config/telescope.php']] },
  { title: 'Laravel Debugbar', links: [['Readme', 'https://github.com/fruitcake/laravel-debugbar'], ['Default config', 'https://github.com/fruitcake/laravel-debugbar/blob/HEAD/config/debugbar.php'], ['PHP Debug Bar', 'https://github.com/php-debugbar/php-debugbar']] },
  { title: 'Spatie Ray', links: [['Laravel configuration', 'https://myray.app/docs/php/laravel/configuration'], ['Usage', 'https://myray.app/docs/php/laravel/usage'], ['Remote debugging', 'https://myray.app/docs/features/remote'], ['MCP', 'https://myray.app/docs/features/mcp'], ['Licences and price', 'https://spatie.be/products/ray']] },
  { title: 'Clockwork', links: [['Documentation', 'https://underground.works/clockwork/'], ['Default config', 'https://github.com/itsgoingd/clockwork/blob/HEAD/Clockwork/Support/Laravel/config/clockwork.php']] },
  { title: 'Laravel Herd Pro', links: [['Insights', 'https://herd.laravel.com/docs/macos/debugging/insights'], ['Mail', 'https://herd.laravel.com/docs/macos/herd-pro-services/mail'], ['Xdebug', 'https://herd.laravel.com/docs/macos/debugging/xdebug-detection'], ['Price', 'https://herd.laravel.com/checkout']] },
  { title: 'EnvKit', links: [['Documentation', 'https://envkit.net/docs'], ['Licence', 'https://github.com/Env-Kit/envkit-releases']] },
  { title: 'Buggregator', links: [['Readme', 'https://github.com/buggregator/server'], ['Request timeline', 'https://docs.buggregator.dev/config/request-timeline.html'], ['Ray calls', 'https://docs.buggregator.dev/config/ray.html'], ['Xdebug', 'https://docs.buggregator.dev/config/xdebug.html'], ['MCP', 'https://docs.buggregator.dev/config/mcp.html']] },
]

const picked = ref([0, 1, 2])
const onlyDifferences = ref(true)

const columns = computed(() => [...picked.value].sort((a, b) => a - b).concat(ours))
const isLocked = (index) =>
  picked.value.includes(index) ? picked.value.length === 1 : picked.value.length >= maxPicked
const isSame = (cells) => cells.every(({ kind }) => kind !== 'text' && kind === cells[0].kind)

const total = groups.reduce((sum, group) => sum + group.rows.length, 0)
const visibleGroups = computed(() =>
  groups
    .map(({ title, rows }) => ({
      title,
      rows: rows
        .map(({ feature, cells }) => ({ feature, cells: columns.value.map((index) => cells[index]) }))
        .filter(({ cells }) => !onlyDifferences.value || !isSame(cells)),
    }))
    .filter(({ rows }) => rows.length > 0),
)
const shown = computed(() => visibleGroups.value.reduce((sum, group) => sum + group.rows.length, 0))
const summary = computed(() =>
  onlyDifferences.value
    ? `${shown.value} of ${total} rows, where the answer is not the same for all.`
    : `All ${total} rows.`,
)
const href = (link) => (link.startsWith('/') ? withBase(link) : link)
</script>

<template>
  <div class="ld-home">
    <div class="ld-shell">
      <section class="ld-section compare-hero">
        <h1>LaraDumps next to seven other Laravel debugging tools</h1>
        <p class="ld-sub">
          They all show what your Laravel app does while you build it. They differ in where you read the output, how
          long it is kept and what it costs.
        </p>
        <div class="places">
          <figure v-for="place in places" :key="place.id">
            <div v-if="place.id === 'page'" class="win" aria-hidden="true">
              <div class="bar"><i /><i /><i /><span>shop.test/checkout</span></div>
              <div class="skeleton"><i /><i /></div>
              <div class="panel">
                <p><b>Queries</b><span>Logs</span><span>Jobs</span></p>
                <p class="query"><span>select * from orders</span><span>1.2 ms</span></p>
                <p class="query"><span>select * from items</span><span>0.8 ms</span></p>
              </div>
            </div>
            <div v-else-if="place.id === 'app'" class="win" aria-hidden="true">
              <div class="bar"><i /><i /><i /><span>Dumps</span></div>
              <div class="lines is-dumps">
                <p><b>$order</b><span>Order #1042</span><span>checkout.php:31</span></p>
                <p><b>$total</b><span>189.90</span><span>cart.php:18</span></p>
                <p><b>$user</b><span>array:3</span><span>login.php:52</span></p>
              </div>
            </div>
            <div v-else class="win" aria-hidden="true">
              <div class="bar"><i /><i /><i /><span>shop.test/telescope</span></div>
              <div class="lines is-requests">
                <p><b>GET</b><span>/checkout</span><span>200</span></p>
                <p><b>POST</b><span>/orders</span><span>302</span></p>
                <p><b>GET</b><span>/account</span><span class="is-error">500</span></p>
              </div>
            </div>
            <figcaption>
              <h2 class="place-title">{{ place.title }}</h2>
              <ul class="who">
                <li v-for="tool in place.tools" :key="tool" :class="{ 'is-ours': tool === 'LaraDumps' }">
                  <ToolLogo :tool="tool" />{{ tool }}
                </li>
              </ul>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="ld-section is-ruled">
        <h2 class="ld-h2">Which one fits</h2>
        <div class="cards">
          <div v-for="item in fits" :key="item.tool">
            <h3><ToolLogo :tool="item.tool" />{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>
        </div>
      </section>

      <section class="ld-section is-ruled">
        <h2 class="ld-h2">Feature by feature</h2>
        <p class="ld-sub">
          Last reviewed on <time :datetime="reviewed.iso">{{ reviewed.label }}</time>. A tool may have added or changed
          a feature since then, so check its docs too. If a row is out of date,
          <a class="source" href="https://github.com/laradumps/laradumps-docs/issues" target="_blank" rel="noopener noreferrer">open an issue</a>.
        </p>
        <p class="summary" aria-live="polite">{{ summary }}</p>

        <div class="tools">
          <div class="picker" role="group" aria-labelledby="compare-with">
            <b id="compare-with">Compare with <span>up to {{ maxPicked }}</span></b>
            <label v-for="(tool, index) in tools.slice(0, ours)" :key="tool">
              <input v-model="picked" type="checkbox" :value="index" :disabled="isLocked(index)" />
              <span><ToolLogo :tool="tool" />{{ tool }}</span>
            </label>
          </div>
          <label class="switch">
            <input v-model="onlyDifferences" type="checkbox" role="switch" />
            Only differences
          </label>
        </div>

        <ul class="legend">
          <li><i class="mark is-yes" aria-hidden="true" />Yes</li>
          <li><i class="mark is-opt-in" aria-hidden="true" />Yes, but off until you turn it on</li>
          <li><i class="mark is-no" aria-hidden="true" />No, or not in its docs</li>
        </ul>

        <table>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th v-for="index in columns" :key="index" scope="col" :class="{ 'is-ours': index === ours }">
                <span class="tool"><ToolLogo :tool="tools[index]" />{{ tools[index] }}</span>
              </th>
            </tr>
          </thead>
          <tbody v-for="group in visibleGroups" :key="group.title">
            <tr class="group">
              <th :colspan="columns.length + 1" scope="colgroup">{{ group.title }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.feature">
              <th scope="row">{{ row.feature }}</th>
              <td
                v-for="(cell, position) in row.cells"
                :key="columns[position]"
                :data-tool="tools[columns[position]]"
                :class="{ 'is-ours': columns[position] === ours }"
              >
                <span v-if="cell.kind === 'text'">{{ cell.note }}</span>
                <span v-else class="cell">
                  <i class="mark" :class="`is-${cell.kind}`" aria-hidden="true" />
                  <span class="visually-hidden">{{ words[cell.kind] }}</span>
                  <small v-if="cell.note">{{ cell.note }}</small>
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <p class="note">
          Herd Pro and EnvKit record after you turn capture on once. Buggregator records after you point your app’s
          mail, logs, dumps and Sentry SDK at it.
        </p>
      </section>

      <section class="ld-section is-ruled">
        <h2 class="ld-h2">Where another tool fits better</h2>
        <div class="cards">
          <div v-for="item in better" :key="item.title">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </div>
        </div>
      </section>

      <section class="ld-section is-ruled">
        <h2 class="ld-h2">You can keep more than one</h2>
        <p class="ld-sub">
          LaraDumps listens on port 9191 and Ray on 23517, so both apps can run together. LaraDumps also keeps its own
          requests out of Telescope and Debugbar.
        </p>
      </section>

      <section class="ld-section is-ruled">
        <h2 class="ld-h2">Sources</h2>
        <p class="ld-sub">
          Read on <time :datetime="reviewed.iso">{{ reviewed.label }}</time>. The linked pages are the authority.
        </p>
        <dl class="sources">
          <div v-for="item in sources" :key="item.title">
            <dt>{{ item.title }}</dt>
            <dd v-for="[label, link] in item.links" :key="link">
              <a
                class="source"
                :href="href(link)"
                :target="link.startsWith('/') ? undefined : '_blank'"
                :rel="link.startsWith('/') ? undefined : 'noopener noreferrer'"
              >{{ label }}</a>
            </dd>
          </div>
        </dl>
        <p class="note">
          The other tools and their logos belong to their owners. LaraDumps is not affiliated with any of them.
        </p>
      </section>

      <HomeFooter />
    </div>
  </div>
</template>

<style scoped>
.compare-hero { padding-block: clamp(40px, 6vw, 72px); }
h1 {
  max-width: 20ch;
  font-family: var(--ld-font-display);
  font-size: clamp(2.125rem, 5vw, 3.5rem);
  line-height: 1.06;
  font-weight: 700;
  letter-spacing: -0.035em;
  color: var(--ld-text-1);
  text-wrap: balance;
}
h3, .place-title {
  font-family: var(--ld-font-display);
  font-size: 17px;
  line-height: 1.35;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ld-text-1);
}

.places { display: grid; gap: 34px 24px; margin-top: clamp(30px, 4vw, 48px); }
figure { margin: 0; min-width: 0; }
figcaption { margin-top: 14px; }
.win {
  display: flex;
  flex-direction: column;
  height: 196px;
  overflow: hidden;
  border: 1px solid var(--ld-line-strong);
  border-radius: 12px;
  background: var(--ld-bg-elevated);
  font-size: 14px;
}
.bar { display: flex; align-items: center; gap: 6px; padding: 9px 12px; border-bottom: 1px solid var(--ld-line); background: var(--ld-bg-alt); }
.bar i { width: 9px; height: 9px; border-radius: 50%; background: var(--ld-line-strong); }
.bar span { margin-inline-start: 8px; font: 13px/1.5 var(--ld-font-mono); color: var(--ld-text-2); }
.skeleton { flex: 1; display: grid; gap: 8px; align-content: start; padding: 14px 16px; }
.skeleton i { width: 70%; height: 8px; border-radius: 4px; background: var(--ld-line); }
.skeleton i:first-child { width: 42%; height: 13px; background: var(--ld-line-strong); }
.panel { padding: 9px 14px 12px; border-top: 2px solid var(--ld-brand); background: #171715; color: #f3f3ee; }
.dark .panel { background: #080807; }
.panel p { display: flex; gap: 16px; font-size: 13px; line-height: 1.75; }
.panel p:first-child { margin-bottom: 4px; color: #aeada4; }
.panel b { font-weight: 600; color: #f7c631; }
.panel .query { justify-content: space-between; font-family: var(--ld-font-mono); white-space: nowrap; }
.panel .query span:last-child { color: #aeada4; }
.lines { flex: 1; display: grid; }
.lines p { display: grid; gap: 2px 12px; align-content: center; align-items: baseline; padding: 6px 16px; color: var(--ld-text-1); }
.lines p + p { border-top: 1px solid var(--ld-line); }
.lines b, .lines span:last-child { font: 500 13px/1.5 var(--ld-font-mono); }
.lines span:last-child { font-weight: 400; color: var(--ld-text-2); }
.is-dumps p { grid-template-columns: auto 1fr auto; }
.is-dumps b { font-size: 14px; color: var(--ld-brand-text); }
.is-requests p { grid-template-columns: 48px 1fr auto; font-family: var(--ld-font-mono); font-size: 13px; }
.is-requests b { color: var(--ld-text-2); }
.lines .is-error:last-child { color: var(--ld-danger-text); }

.who { display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 10px; font-size: 15px; color: var(--ld-text-2); }
.who li, .tool { display: flex; align-items: center; gap: 7px; }
.who .is-ours { font-weight: 500; color: var(--ld-text-1); }

.cards { display: grid; gap: 0 clamp(24px, 4vw, 56px); margin-top: clamp(22px, 3vw, 36px); }
.cards > div { padding-block: 20px 26px; border-top: 1px solid var(--ld-line-strong); }
.cards h3 { display: flex; align-items: center; gap: 10px; }
.cards p { margin-top: 8px; max-width: 62ch; font-size: 16px; line-height: 1.6; color: var(--ld-text-2); }

time { font-weight: 600; color: var(--ld-text-1); white-space: nowrap; }
.summary { margin-top: 26px; font-size: 15px; color: var(--ld-text-2); }
.tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 28px;
  margin-top: 10px;
  padding-block: 8px;
  border-block: 1px solid var(--ld-line);
}
.picker { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.picker b { margin-inline-end: 10px; font-size: 14px; font-weight: 500; color: var(--ld-text-1); }
.picker b span { font-weight: 400; color: var(--ld-text-2); }
.picker label { position: relative; display: block; }
.picker input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.picker label > span {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 7px;
  font-size: 14px;
  color: var(--ld-text-2);
}
.picker :deep(.logo) { width: 16px; height: 16px; font-size: 10px; filter: grayscale(1); opacity: 0.6; }
.picker input:checked + span { border-color: var(--ld-line-strong); background: var(--ld-bg-elevated); color: var(--ld-text-1); }
.picker input:checked + span :deep(.logo),
.picker input:enabled:hover + span :deep(.logo) { filter: none; opacity: 1; }
.picker input:enabled:not(:checked):hover + span { background: var(--ld-bg-hover); color: var(--ld-text-1); }
.picker input:focus-visible + span { outline: 2px solid var(--ld-brand); outline-offset: 2px; }
.picker input:disabled { cursor: not-allowed; }
.picker input:disabled:not(:checked) + span { opacity: 0.5; }

.switch { display: inline-flex; align-items: center; gap: 9px; min-height: 44px; font-size: 14px; font-weight: 500; color: var(--ld-text-1); cursor: pointer; }
.switch input {
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  margin: 0;
  border-radius: 99px;
  background: var(--ld-line-strong);
  appearance: none;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.switch input::after {
  content: "";
  position: absolute;
  inset: 3px auto auto 3px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.15s ease;
}
.switch input:checked { background: var(--ld-brand); }
.switch input:checked::after { transform: translateX(14px); }
.switch input:focus-visible { outline: 2px solid var(--ld-brand); outline-offset: 3px; }

.legend { display: flex; flex-wrap: wrap; gap: 8px 22px; margin: 14px 0 6px; font-size: 14px; color: var(--ld-text-2); }
.legend li { display: inline-flex; align-items: center; gap: 8px; }
.mark { flex: none; display: block; width: 20px; height: 20px; background: var(--ld-text-1); mask: center / 20px 20px no-repeat; }
.is-yes { mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill-rule='evenodd' d='M10 .5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm4.95 7.35-5.65 6.05a1 1 0 0 1-1.44.02l-2.8-2.8a1 1 0 1 1 1.42-1.42l2.06 2.06 4.95-5.28a1 1 0 0 1 1.46 1.37Z'/%3E%3C/svg%3E"); }
.is-opt-in { mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill-rule='evenodd' d='M10 .5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 1.8v15.4a7.7 7.7 0 0 1 0-15.4Z'/%3E%3C/svg%3E"); }
.is-no { background: var(--ld-text-2); mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Crect x='4.5' y='9' width='11' height='2' rx='1'/%3E%3C/svg%3E"); }

table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 15px; line-height: 1.4; color: var(--ld-text-1); }
th, td { padding: 13px 12px; border-bottom: 1px solid var(--ld-line); text-align: start; vertical-align: top; }
thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  padding-block: 14px;
  border-bottom: 0;
  background: var(--ld-bg);
  box-shadow: inset 0 -1px var(--ld-line-strong);
  font: 600 15px/1.4 var(--ld-font-display);
}
tbody th { font-weight: 500; }
td.is-ours, thead .is-ours { background: color-mix(in srgb, var(--ld-brand) 13%, var(--ld-bg)); }
thead .is-ours { color: var(--ld-brand-text); }
.group th { padding-top: 34px; border-bottom-color: var(--ld-line-strong); font: 700 17px/1.4 var(--ld-font-display); letter-spacing: -0.01em; }
.cell { display: flex; align-items: flex-start; gap: 9px; }
.cell small { padding-top: 1px; font-size: 14px; line-height: 1.4; color: var(--ld-text-2); }
.note { margin-top: 14px; max-width: 72ch; font-size: 14px; line-height: 1.6; color: var(--ld-text-2); }

.source { color: var(--ld-brand-text); text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 3px; }
.source:hover { text-decoration-color: currentColor; }
.source:focus-visible { outline: 2px solid var(--ld-brand); outline-offset: 2px; border-radius: 2px; }
.sources { display: grid; gap: 20px 40px; margin: 28px 0 0; font-size: 15px; }
.sources > div { display: flex; flex-wrap: wrap; align-content: start; gap: 2px 14px; }
.sources dt { width: 100%; font-weight: 600; color: var(--ld-text-1); }
.sources dd { margin: 0; }

@media (min-width: 701px) {
  .cards, .sources { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 860px) {
  .places { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 960px) {
  thead th { top: calc(var(--vp-nav-height) + var(--vp-layout-top-height, 0px)); }
}
@media (pointer: coarse) {
  .picker label > span { height: 44px; }
}
@media (max-width: 700px) {
  .picker b { width: 100%; margin-top: 8px; }
  table, tbody, tr, tbody th, td { display: block; }
  thead { display: none; }
  tr:not(.group) { padding-block: 12px; border-bottom: 1px solid var(--ld-line); }
  tbody th, td { padding: 5px 0; border: 0; }
  tr:not(.group) th { padding-bottom: 6px; font-weight: 600; }
  .group { padding-top: 22px; }
  .group th { padding: 0 0 8px; border-bottom: 1px solid var(--ld-line-strong); }
  td { display: grid; grid-template-columns: 104px 1fr; gap: 10px; }
  td::before { content: attr(data-tool); padding-top: 1px; font-size: 14px; color: var(--ld-text-2); }
  td.is-ours { margin-inline: -8px; padding-inline: 8px; border-radius: 7px; }
}
@media (prefers-reduced-motion: reduce) {
  .switch input, .switch input::after { transition: none; }
}
</style>
