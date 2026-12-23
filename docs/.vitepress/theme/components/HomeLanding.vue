<script setup>
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import AppPreview from './AppPreview.vue'
import Contributors from './Contributors.vue'
import HomeBench from './HomeBench.vue'
import HomeFooter from './HomeFooter.vue'
import LensShowcase from './LensShowcase.vue'

const installCommands = {
  laravel: 'composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W',
  php: 'composer require laradumps/laradumps-core:5.x-dev --dev -W',
}

const activeRuntime = ref('laravel')
const copiedInstall = ref(false)
const copiedSetup = ref(false)
const activeSceneId = ref('home')
const lensTab = ref('home')
const downloadLabel = ref('Download v5')

const stars = ref(null)

onMounted(async () => {
  const ua = `${navigator.platform} ${navigator.userAgent}`.toLowerCase()
  if (ua.includes('mac')) downloadLabel.value = 'Download for macOS'
  else if (ua.includes('win')) downloadLabel.value = 'Download for Windows'
  else if (ua.includes('linux')) downloadLabel.value = 'Download for Linux'

  try {
    const cached = localStorage.getItem('ld-gh-stars')
    if (cached) {
      const parsed = Number(cached)
      if (Number.isFinite(parsed) && parsed > 0) stars.value = parsed
    }
    const res = await fetch('https://api.github.com/repos/laradumps/laradumps')
    if (res.ok) {
      const data = await res.json()
      if (typeof data.stargazers_count === 'number') {
        stars.value = data.stargazers_count
        localStorage.setItem('ld-gh-stars', String(data.stargazers_count))
      }
    }
  } catch {}
})

const starsText = computed(() => {
  if (!stars.value) return 'GitHub'
  return `${stars.value.toLocaleString('en-US')} stars`
})

const installCommand = computed(() => installCommands[activeRuntime.value])

async function copyInstall() {
  try {
    await navigator.clipboard.writeText(installCommand.value)
    copiedInstall.value = true
    setTimeout(() => (copiedInstall.value = false), 1500)
  } catch {}
}

const setupSnippet = `composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W
php artisan ds:init

ds($order)->label('order');
ds($order)->danger();`

async function copySetup() {
  try {
    await navigator.clipboard.writeText(setupSnippet)
    copiedSetup.value = true
    setTimeout(() => (copiedSetup.value = false), 1500)
  } catch {}
}

function scrollToWorkbench() {
  document.getElementById('lens-workbench')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const integrations = [
  { name: 'Laravel', tag: '', icon: 'M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.6 8 12 11.7 5.4 8 12 4.3ZM5 9.6l6 3.3v6.5l-6-3.3V9.6Zm8 9.8v-6.5l6-3.3v6.5l-6 3.3Z' },
  { name: 'Livewire', tag: '', icon: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z' },
  { name: 'Inertia', tag: '', icon: 'M6 7l5 5-5 5M13 7l5 5-5 5' },
  { name: 'Pest', tag: '', icon: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' },
  { name: 'Brain', tag: '', icon: 'M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11' },
  { name: 'Xdebug', tag: '', icon: 'M8 2l1.9 1.9M14.1 3.9 16 2M9 7.1v-1a3 3 0 1 1 6 0v1M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9' },
  { name: 'Claude & Cursor', tag: 'MCP', icon: 'M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z' },
]

const bentoCards = [
  {
    title: 'Profiler & flame graphs.',
    text: 'Timeline, hotspots, and xhprof CPU and memory flame graphs down to each query and view.',
    link: '/debug/profiler',
    icon: 'M3 3v18h18M7 15l4-4 3 3 6-6',
  },
  {
    title: 'Xdebug in the same window.',
    text: 'Breakpoints, step over, step into, and live watches right next to your dumps.',
    link: '/debug/xdebug',
    icon: 'M8 2l1.9 1.9M14.1 3.9 16 2M9 7.1v-1a3 3 0 1 1 6 0v1M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9',
  },
  {
    title: 'Livewire, Inertia & Pest.',
    text: 'Component state diffs, page visits, and dumps captured straight from failing tests.',
    link: '/debug/livewire',
    icon: 'M12 2l10 5-10 5L2 7l10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  },
  {
    title: 'Your AI agent reads it too.',
    text: 'Built-in MCP server hands dumps, queries, logs, and Lens requests to Claude Code and Cursor.',
    link: '/debug/mcp-server',
    icon: 'M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z',
  },
]

const scenarioTabs = [
  { id: 'home', label: 'Overview', lens: 'home' },
  { id: 'queries', label: 'SQL & N+1', lens: 'queries' },
  { id: 'timeline', label: 'Timeline', lens: 'timeline' },
  { id: 'inspect', label: 'Livewire & Brain', lens: 'inspect' },
]

const scenes = {
  home: {
    file: 'app/Http/Controllers/CheckoutController.php',
    lang: 'PHP',
    explain: 'Home surfaces failing queries, duplicate SQL, and request latency first.',
    linkLabel: 'LaraDumps Lens',
    href: '/debug/lens',
    lines: [
      [{ t: '$orders = Order::where(', c: '' }, { t: "'user_id'", c: 'str' }, { t: ', $id)->get();', c: '' }],
      [{ t: 'ds', c: 'fn' }, { t: '($cart)->', c: '' }, { t: 'label', c: 'fn' }, { t: '(', c: '' }, { t: "'checkout-totals'", c: 'str' }, { t: ');', c: '' }],
      [{ t: 'return', c: 'kw' }, { t: ' $this->process($orders);', c: '' }],
    ],
  },
  queries: {
    file: 'app/Http/Controllers/CheckoutController.php:38',
    lang: 'SQL + Trace',
    explain: 'Duplicate SQL shapes group automatically with line trace and eager-load hints.',
    linkLabel: 'Queries & N+1',
    href: '/debug/lens#queries',
    lines: [
      [{ t: 'foreach', c: 'kw' }, { t: ' ($orders ', c: '' }, { t: 'as', c: 'kw' }, { t: ' $order) {', c: '' }],
      [{ t: '    $subtotal += $order->items->sum(', c: '' }, { t: "'price'", c: 'str' }, { t: ');', c: '' }],
      [{ t: '}', c: '' }, { t: " // Try Order::with('items')", c: 'cm' }],
    ],
  },
  timeline: {
    file: 'Request Waterfall · 42.8 ms',
    lang: 'Timeline',
    explain: 'One waterfall for Laravel phases, SQL queries, HTTP calls, and Web Vitals.',
    linkLabel: 'Timeline & spans',
    href: '/debug/lens#tabs',
    lines: [
      [{ t: '1. Bootstrap + Middleware   ', c: '' }, { t: '13.4 ms', c: 'num' }],
      [{ t: '2. Controller + ', c: '' }, { t: '14', c: 'num' }, { t: ' SQL      ', c: '' }, { t: '24.6 ms', c: 'num' }],
      [{ t: '3. Response + Views          ', c: '' }, { t: '4.8 ms', c: 'num' }],
    ],
  },
  inspect: {
    file: 'app/Brain/Checkout/ProcessOrderWorkflow.php',
    lang: 'Livewire & Brain',
    explain: 'Inspect Livewire component diffs alongside Brain workflows and Auth checks.',
    linkLabel: 'Brain Workflows',
    href: '/debug/brain',
    lines: [
      [{ t: 'protected array $tasks = [', c: '' }],
      [{ t: '    ValidateInventoryTask::class,', c: '' }, { t: ' ChargePaymentTask::class,', c: '' }],
      [{ t: '    SendReceiptAction::class', c: '' }, { t: '];', c: '' }],
    ],
  },
}

const currentScene = computed(() => scenes[activeSceneId.value] ?? scenes.home)

function selectScenario(tab) {
  activeSceneId.value = tab.id
  lensTab.value = tab.lens
}

function syncFromLens(tabId) {
  lensTab.value = tabId
  if (scenes[tabId]) {
    activeSceneId.value = tabId
  }
}

const steps = [
  {
    title: 'Install the desktop app.',
    text: 'Free and open source for macOS, Windows, and Linux.',
    linkLabel: 'Download',
    link: '/get-started/installation',
  },
  {
    title: 'Require the Composer package.',
    text: 'Dev dependency only; installs in seconds.',
    linkLabel: 'Quick start',
    link: '/get-started/quick-start',
  },
  {
    title: 'Call ds() anywhere.',
    text: 'Dumps appear in the app and in Lens while your request keeps running.',
  },
]

const docLinks = [
  {
    title: 'Getting Started',
    href: '/get-started/installation',
    description: 'Install the desktop app, add laradumps/laradumps via Composer, and run php artisan ds:init.',
  },
  {
    title: 'Desktop App & CLI',
    href: '/get-started/the-app',
    description: 'Inspect live dumps, switch theme skins, search history, and query runs from Artisan.',
  },
  {
    title: 'LaraDumps Lens',
    href: '/debug/lens',
    description: 'A panel inside your local pages for request metrics, N+1 hints, EXPLAIN, and timelines.',
  },
  {
    title: 'Livewire & Brain',
    href: '/debug/livewire',
    description: 'Track component state diffs with DOM highlights and follow Brain workflows step by step.',
  },
  {
    title: 'Profiler & Xdebug',
    href: '/debug/profiler',
    description: 'Flame graphs with xhprof and step-by-step Xdebug debugging in the same window.',
  },
  {
    title: 'MCP Server & SDKs',
    href: '/debug/mcp-server',
    description: 'Connect Claude Code or Cursor to your dumps and logs, or debug JavaScript and Go apps.',
  },
]
</script>

<template>
  <div class="ld-home">
    <div class="ld-shell">
      <!-- 1. Hero -->
      <section class="ld-section hero-section">
        <div class="hero-glow" aria-hidden="true"></div>

        <div class="hero-copy">
          <a class="hero-pill" :href="withBase('/debug/lens')">
            <span class="pill-dot" aria-hidden="true"></span>
            <span>v5 beta · LaraDumps Lens inside your pages</span>
            <span class="arrow" aria-hidden="true">→</span>
          </a>

          <h1 class="hero-title">Debug PHP &amp; Laravel without stopping your app.</h1>

          <p class="hero-lead">
            Replace <code>dd()</code> with <code>ds()</code>. Inspect dumps, SQL queries, Livewire state, Inertia visits, Brain workflows, and Xdebug profiles in the desktop app or straight inside your browser.
          </p>

          <div class="hero-ctas">
            <a class="ld-btn ld-btn-primary" :href="withBase('/get-started/installation')">
              {{ downloadLabel }}
              <span class="arrow" aria-hidden="true">→</span>
            </a>
            <a class="ld-btn ld-btn-ghost" :href="withBase('/get-started/introduction')">
              Read the docs
              <span class="arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div class="install-box">
            <div class="install-tabs" role="tablist" aria-label="Runtime package">
              <button
                type="button"
                role="tab"
                class="install-tab"
                :class="{ 'is-active': activeRuntime === 'laravel' }"
                :aria-selected="activeRuntime === 'laravel'"
                @click="activeRuntime = 'laravel'"
              >
                Laravel
              </button>
              <button
                type="button"
                role="tab"
                class="install-tab"
                :class="{ 'is-active': activeRuntime === 'php' }"
                :aria-selected="activeRuntime === 'php'"
                @click="activeRuntime = 'php'"
              >
                PHP
              </button>
            </div>
            <div class="install-cmd">
              <span class="prompt" aria-hidden="true">$</span>
              <code>{{ installCommand }}</code>
            </div>
            <button
              type="button"
              class="copy-btn"
              :aria-label="`Copy ${installCommand}`"
              @click="copyInstall"
            >
              <svg v-if="copiedInstall" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ copiedInstall ? 'Copied' : 'Copy' }}</span>
            </button>
          </div>

          <p class="hero-trust">
            <span>MIT Open Source</span>
            <span aria-hidden="true">·</span>
            <span>macOS, Windows &amp; Linux</span>
            <span aria-hidden="true">·</span>
            <a href="https://github.com/laradumps/laradumps" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
              </svg>
              <span>{{ starsText }}</span>
            </a>
          </p>
        </div>

        <!-- 2. Hero Shot: Interactive Desktop App + Overlapping Lens Card -->
        <div class="hero-shot-wrap">
          <div class="ld-frame hero-frame">
            <div class="hero-stage">
              <AppPreview screen="home" />

              <aside class="hero-lens-float" aria-label="LaraDumps Lens quick preview">
                <div class="float-chrome">
                  <span class="float-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="float-url">shop.test/checkout</span>
                  <span class="float-pill">Lens</span>
                </div>
                <div class="float-body">
                  <div class="float-row">
                    <span class="float-warn">1 N+1</span>
                    <strong>CheckoutController.php:38</strong>
                    <span class="float-ms">42.8 ms</span>
                  </div>
                  <p class="float-hint">
                    <code>order_items</code> ran 8× — try <code>-&gt;with('items')</code>
                  </p>
                  <button type="button" class="float-btn" @click="scrollToWorkbench">
                    <span>Try Lens below</span>
                    <kbd class="ld-kbd">Alt+Shift+L</kbd>
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Integrations Strip -->
      <section class="ld-section is-ruled integrations-band" aria-label="Supported stack">
        <p class="integrations-label">Works with your Laravel &amp; PHP workflow</p>
        <ul class="integrations-list">
          <li v-for="item in integrations" :key="item.name" class="integration-item">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="item.icon" />
            </svg>
            <span>{{ item.name }}</span>
            <span v-if="item.tag" class="integration-tag">{{ item.tag }}</span>
          </li>
        </ul>
      </section>

      <!-- 4. Bento: From ds() to the line that ran it -->
      <section class="ld-section is-ruled ld-reveal">
        <header class="ld-head">
          <p class="ld-eyebrow">Desktop App &amp; Helpers</p>
          <h2 class="ld-h2">From <code>ds()</code> to the line that ran it</h2>
          <p class="ld-sub">
            A request misbehaves. LaraDumps already captured what it dumped, every SQL query it ran, and the exact file and line that triggered it.
          </p>
        </header>

        <div class="bento">
          <div class="cell wide">
            <div class="cell-copy">
              <p>
                <strong>Dumps that don't halt.</strong> Call <code>ds()</code> anywhere. Unlike <code>dd()</code>, the request keeps running and every value arrives as an expandable tree or searchable table.
              </p>
              <a class="ld-link" :href="withBase('/debug/php')">PHP Helpers <span class="arrow" aria-hidden="true">→</span></a>
            </div>
            <div class="bento-media" aria-label="LaraDumps desktop app dump and table capture">
              <img class="only-dark" :src="withBase('/runtime/dump-dark.png')" alt="LaraDumps showing a dumped array and string with file and line metadata" loading="lazy" />
              <img class="only-light" :src="withBase('/runtime/dump-light.png')" alt="LaraDumps showing a dumped array and string with file and line metadata" loading="lazy" />
              <img class="only-dark" :src="withBase('/runtime/table-dark.png')" alt="LaraDumps table view showing users" loading="lazy" />
              <img class="only-light" :src="withBase('/runtime/table-light.png')" alt="LaraDumps table view showing users" loading="lazy" />
            </div>
          </div>

          <div class="cell wide">
            <div class="cell-copy">
              <p>
                <strong>Every query, with its source.</strong> SQL grouped by shape, execution time, the file and line that ran it, and context captured alongside your dumps.
              </p>
              <a class="ld-link" :href="withBase('/debug/laravel')">Laravel &amp; Queries <span class="arrow" aria-hidden="true">→</span></a>
            </div>
            <div class="bento-media" aria-label="LaraDumps desktop app query and context capture">
              <img class="only-dark" :src="withBase('/runtime/laravel-query-dark.png')" alt="LaraDumps showing an SQL query with syntax highlighting and line reference" loading="lazy" />
              <img class="only-light" :src="withBase('/runtime/laravel-query-light.png')" alt="LaraDumps showing an SQL query with syntax highlighting and line reference" loading="lazy" />
              <img class="only-dark" :src="withBase('/runtime/laravel-context-dark.png')" alt="LaraDumps showing Laravel Context attached to a dump" loading="lazy" />
              <img class="only-light" :src="withBase('/runtime/laravel-context-light.png')" alt="LaraDumps showing Laravel Context attached to a dump" loading="lazy" />
            </div>
          </div>

          <a v-for="card in bentoCards" :key="card.title" class="cell small" :href="withBase(card.link)">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path :d="card.icon" />
            </svg>
            <p><strong>{{ card.title }}</strong> {{ card.text }}</p>
            <span class="cell-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <!-- 5. Lens Workbench (Wide Filament-style Code -> Result) -->
      <section id="lens-workbench" class="ld-section is-ruled ld-reveal">
        <header class="ld-head">
          <p class="ld-eyebrow">In-browser · LaraDumps Lens</p>
          <h2 class="ld-h2">Inspect every request inside your page</h2>
          <p class="ld-sub">
            Press <kbd class="ld-kbd">Alt</kbd> <kbd class="ld-kbd">Shift</kbd> <kbd class="ld-kbd">L</kbd> on any local Laravel page when <code>APP_DEBUG</code> is enabled. Nothing to install in your browser.
          </p>
        </header>

        <div class="wb-bar">
          <div class="wb-tabs" role="tablist" aria-label="Lens capabilities">
            <button
              v-for="tab in scenarioTabs"
              :key="tab.id"
              type="button"
              role="tab"
              class="wb-tab"
              :class="{ 'is-active': lensTab === tab.lens }"
              :aria-selected="lensTab === tab.lens"
              @click="selectScenario(tab)"
            >
              {{ tab.label }}
            </button>
          </div>
          <a class="ld-link" :href="withBase(currentScene.href)">{{ currentScene.linkLabel }} <span class="arrow" aria-hidden="true">→</span></a>
        </div>

        <div class="ld-frame">
          <div class="wb-stack">
            <div class="wb-code-strip">
              <div class="wb-code-meta">
                <span class="wb-file">{{ currentScene.file }}</span>
                <span class="wb-lang">{{ currentScene.lang }}</span>
              </div>
              <div class="wb-code-row">
                <pre class="wb-pre"><code><span v-for="(line, li) in currentScene.lines" :key="li" class="code-line"><span v-for="(tok, ti) in line" :key="ti" :class="tok.c ? `c-${tok.c}` : ''">{{ tok.t }}</span></span></code></pre>
                <p class="wb-explain">{{ currentScene.explain }}</p>
              </div>
            </div>

            <div class="wb-lens-stage">
              <LensShowcase :tab="lensTab" @tab-change="syncFromLens" />
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Benchmark (v4 vs v5) -->
      <HomeBench />

      <!-- 7. Running in a minute -->
      <section class="ld-section is-ruled ld-reveal">
        <header class="ld-head">
          <p class="ld-eyebrow">Quick Start</p>
          <h2 class="ld-h2">Running in a minute</h2>
        </header>

        <div class="setup-grid">
          <ol class="steps">
            <li v-for="(step, i) in steps" :key="step.title">
              <span class="step-num">{{ i + 1 }}</span>
              <div>
                <p>
                  <strong>{{ step.title }}</strong> {{ step.text }}
                </p>
                <a v-if="step.link" class="ld-link step-link" :href="withBase(step.link)">
                  {{ step.linkLabel }} <span class="arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          </ol>

          <div class="ld-frame">
            <div class="terminal">
              <div class="terminal-head">
                <span class="float-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="terminal-title">Terminal</span>
                <button type="button" class="terminal-copy" @click="copySetup">
                  {{ copiedSetup ? 'Copied' : 'Copy' }}
                </button>
              </div>
              <pre><code><span class="c"># Add the package to your Laravel app</span>
composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W
php artisan ds:init

<span class="c"># Anywhere in your code</span>
ds($order)->label('order');
ds($order)->danger();</code></pre>
            </div>
          </div>
        </div>

        <p class="setup-note">
          Upgrading from v4? Read the <a :href="withBase('/news-coverage/upgrade-guide#from-version-4')">upgrade guide</a>.
          All helpers in one place: <a :href="withBase('/debug/reference-sheet')">cheat sheet</a>.
        </p>
      </section>

      <!-- 8. Explore the documentation -->
      <section class="ld-section is-ruled ld-reveal">
        <div class="docs-head">
          <div>
            <p class="ld-eyebrow">Documentation</p>
            <h2 class="ld-h2">Explore the documentation</h2>
          </div>
          <a class="ld-link" :href="withBase('/debug/reference-sheet')">Full cheat sheet <span class="arrow" aria-hidden="true">→</span></a>
        </div>

        <div class="docs-grid">
          <a
            v-for="doc in docLinks"
            :key="doc.href"
            class="doc-cell"
            :href="withBase(doc.href)"
          >
            <strong>{{ doc.title }} <span class="arrow" aria-hidden="true">→</span></strong>
            <p>{{ doc.description }}</p>
          </a>
        </div>
      </section>

      <!-- Optional slot (used in systems docs only) -->
      <slot name="before-community" />

      <!-- 9. Community -->
      <section class="ld-section is-ruled ld-reveal">
        <div class="community-card">
          <div class="community-head">
            <div>
              <p class="ld-eyebrow">Open Source</p>
              <h2 class="community-title">Built with the community</h2>
              <p class="community-sub">
                LaraDumps is MIT-licensed and shaped by developers across PHP, Laravel, Electron, and TypeScript.
              </p>
            </div>
            <a
              class="ld-btn ld-btn-ghost"
              href="https://github.com/laradumps/laradumps"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
              </svg>
              <span>Star on GitHub</span>
            </a>
          </div>
          <Contributors :max="36" />
        </div>
      </section>

      <!-- 10. Final CTA -->
      <section class="ld-section is-ruled final-cta ld-reveal">
        <div class="final-glow" aria-hidden="true"></div>
        <header class="ld-head is-center">
          <p class="ld-eyebrow">Get Started</p>
          <h2 class="ld-h2">Debug PHP without stopping your app.</h2>
          <p class="ld-sub">Free and open source for macOS, Windows, and Linux.</p>
        </header>
        <div class="final-actions">
          <a class="ld-btn ld-btn-primary" :href="withBase('/get-started/installation')">
            {{ downloadLabel }}
            <span class="arrow" aria-hidden="true">→</span>
          </a>
          <a class="ld-btn ld-btn-ghost" :href="withBase('/get-started/introduction')">
            Read the docs
            <span class="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <!-- 11. Footer -->
      <HomeFooter />
    </div>
  </div>
</template>

<style scoped>
.ld-home {
  overflow-x: clip;
}

/* Hero */
.hero-section {
  position: relative;
  padding-top: clamp(44px, 7vw, 88px);
  padding-bottom: clamp(56px, 8vw, 96px);
}
.hero-glow {
  position: absolute;
  inset: -40px 0 auto 0;
  height: 540px;
  background: var(--ld-glow);
  pointer-events: none;
}
.hero-copy {
  position: relative;
  max-width: 820px;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-elevated);
  font-family: var(--ld-font-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--ld-text-2);
  text-decoration: none;
  transition: border-color 0.15s ease, color 0.15s ease;
}
.hero-pill:hover {
  border-color: var(--ld-line-strong);
  color: var(--ld-text-1);
}
.pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--ld-brand);
  box-shadow: 0 0 0 3px var(--ld-brand-soft);
}
.hero-pill .arrow {
  color: var(--ld-brand-text);
  transition: transform 0.15s ease;
}
.hero-pill:hover .arrow {
  transform: translateX(3px);
}

.hero-title {
  margin: 22px 0 0;
  max-width: 15.5ch;
  font-family: var(--ld-font-display);
  font-size: var(--ld-land-h1);
  line-height: 1.03;
  font-weight: 600;
  letter-spacing: -0.04em;
  color: var(--ld-text-1);
  text-wrap: balance;
}
.hero-lead {
  max-width: 58ch;
  margin: 20px 0 0;
  font-size: var(--ld-land-lead);
  line-height: 1.6;
  color: var(--ld-text-2);
  text-wrap: pretty;
}
.hero-lead code {
  font-family: var(--ld-font-mono);
  font-size: 0.86em;
  padding: 1px 6px;
  border-radius: 4px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-code);
  color: var(--ld-text-1);
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.install-box {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  max-width: 720px;
  margin-top: 16px;
  border: 1px solid var(--ld-line);
  border-radius: 8px;
  background: var(--ld-bg-code);
  overflow: hidden;
}
@media (min-width: 640px) {
  .install-box {
    flex-wrap: nowrap;
  }
}
.install-tabs {
  display: flex;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  width: 100%;
}
@media (min-width: 640px) {
  .install-tabs {
    width: auto;
    border-bottom: 0;
    border-right: 1px solid var(--ld-line);
    flex: none;
  }
}
.install-tab {
  border: 0;
  background: transparent;
  padding: 8px 12px;
  font-family: var(--ld-font-sans);
  font-size: 12px;
  font-weight: 500;
  color: var(--ld-text-3);
  cursor: pointer;
}
.install-tab:hover {
  color: var(--ld-text-1);
}
.install-tab.is-active {
  background: var(--ld-bg-elevated);
  color: var(--ld-text-1);
}
.install-cmd {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
  padding: 10px 14px;
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ld-text-1);
}
.install-cmd code {
  word-break: break-word;
}
@media (min-width: 640px) {
  .install-cmd {
    align-items: center;
    padding: 0 14px;
    white-space: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .install-cmd::-webkit-scrollbar { display: none; }
  .install-cmd code { word-break: normal; }
}
.install-cmd .prompt {
  color: var(--ld-brand-text);
  user-select: none;
}
.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 0;
  border-left: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  padding: 0 14px;
  min-height: 40px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ld-text-2);
  cursor: pointer;
  flex: none;
  transition: background-color 0.14s ease, color 0.14s ease;
}
.copy-btn:hover {
  background: var(--ld-bg-hover);
  color: var(--ld-text-1);
}

.hero-trust {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  margin: 18px 0 0;
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ld-text-3);
}
.hero-trust a {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ld-text-2);
  text-decoration: none;
}
.hero-trust a svg {
  color: var(--ld-brand-text);
}
.hero-trust a:hover {
  color: var(--ld-text-1);
}

/* Hero Shot */
.hero-shot-wrap {
  position: relative;
  margin-top: clamp(32px, 5vw, 52px);
}
.hero-frame {
  box-shadow:
    inset 0 0 0 1px var(--ld-frame-ring),
    0 32px 72px -32px rgba(0, 0, 0, 0.55);
}
.hero-stage {
  position: relative;
  display: grid;
  gap: 12px;
}
.hero-lens-float {
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  background: var(--ld-bg-elevated);
  overflow: hidden;
  box-shadow: 0 20px 44px -16px rgba(0, 0, 0, 0.45);
}
@media (min-width: 960px) {
  .hero-lens-float {
    position: absolute;
    right: 16px;
    bottom: 16px;
    width: 340px;
  }
}
.float-chrome {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 10px;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ld-text-3);
}
.float-dots {
  display: inline-flex;
  gap: 5px;
}
.float-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ld-line-strong);
}
.float-url {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.float-pill {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--ld-brand-soft);
  color: var(--ld-brand-text);
  font-size: 10px;
  font-weight: 600;
}
.float-body {
  padding: 12px;
  display: grid;
  gap: 8px;
}
.float-row {
  display: flex;
  align-items: center;
  gap: 7px;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ld-text-1);
}
.float-row strong {
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.float-warn {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--ld-brand-soft);
  color: var(--ld-brand-text);
  font-weight: 600;
  flex: none;
}
.float-ms {
  margin-left: auto;
  color: var(--ld-text-3);
  flex: none;
}
.float-hint {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--ld-text-2);
}
.float-hint code {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ld-text-1);
}
.float-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: 1px solid var(--ld-line);
  border-radius: 6px;
  background: var(--ld-bg-code);
  font-size: 12px;
  font-weight: 500;
  color: var(--ld-text-1);
  cursor: pointer;
  transition: border-color 0.14s ease, background-color 0.14s ease;
}
.float-btn:hover {
  border-color: var(--ld-brand);
  background: var(--ld-bg-hover);
}

/* Integrations */
.integrations-band {
  padding-top: 40px;
  padding-bottom: 40px;
}
.integrations-label {
  margin: 0 0 18px;
  text-align: center;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ld-text-3);
}
.integrations-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px 28px;
}
.integration-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ld-font-display);
  font-size: 14px;
  font-weight: 600;
  color: var(--ld-text-2);
  opacity: 0.72;
  transition: opacity 0.15s ease, color 0.15s ease;
}
.integration-item:hover {
  opacity: 1;
  color: var(--ld-text-1);
}
.integration-tag {
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid var(--ld-line);
  font-family: var(--ld-font-mono);
  font-size: 10px;
  font-weight: 500;
  color: var(--ld-text-3);
}

/* Bento */
.bento {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  border: 1px solid var(--ld-line);
  border-radius: 12px;
  overflow: hidden;
  background: var(--ld-line);
}
@media (min-width: 640px) {
  .bento { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 960px) {
  .bento { grid-template-columns: repeat(4, 1fr); }
  .bento .wide { grid-column: span 2; }
}
.cell {
  background: var(--ld-bg);
  color: inherit;
  text-decoration: none;
}
.cell.wide {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 28px 28px 0;
}
.cell-copy p {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--ld-text-2);
}
.cell-copy strong {
  color: var(--ld-text-1);
  font-weight: 600;
}
.cell-copy .ld-link {
  margin-top: 14px;
}
.cell-copy code {
  font-family: var(--ld-font-mono);
  font-size: 0.88em;
  color: var(--ld-text-1);
}

.bento-media {
  position: relative;
  display: grid;
  gap: 8px;
  padding: 12px 12px 0;
  border: 1px solid var(--ld-line);
  border-bottom: 0;
  border-radius: 10px 10px 0 0;
  background: var(--ld-bg-alt);
  max-height: 250px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, #000 72%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 72%, transparent 100%);
}
.bento-media img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
  border: 1px solid var(--ld-line);
}
.bento-media .only-dark { display: none; }
.bento-media .only-light { display: block; }
:global(html.dark) .bento-media .only-dark { display: block; }
:global(html.dark) .bento-media .only-light { display: none; }

a.cell.small {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 26px;
  transition: background-color 0.15s ease;
}
a.cell.small:hover {
  background: var(--ld-bg-alt);
}
a.cell.small svg {
  color: var(--ld-text-1);
}
a.cell.small p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--ld-text-2);
}
a.cell.small strong {
  color: var(--ld-text-1);
  font-weight: 600;
}
.cell-arrow {
  margin-top: auto;
  font-size: 13px;
  color: var(--ld-text-3);
  transition: transform 0.15s ease, color 0.15s ease;
}
a.cell.small:hover .cell-arrow {
  transform: translateX(3px);
  color: var(--ld-brand-text);
}

/* Workbench */
.wb-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  margin-bottom: 14px;
}
.wb-tabs {
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  padding: 3px;
  border-radius: 8px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}
.wb-tabs::-webkit-scrollbar { display: none; }
.wb-tab {
  border: 0;
  background: transparent;
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ld-text-2);
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.14s ease, background-color 0.14s ease;
}
.wb-tab:hover { color: var(--ld-text-1); }
.wb-tab.is-active {
  background: var(--ld-bg-elevated);
  color: var(--ld-text-1);
  box-shadow: inset 0 0 0 1px var(--ld-line-strong);
}

.wb-stack {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  overflow: hidden;
  background: var(--ld-bg-elevated);
}
.wb-code-strip {
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-code);
}
.wb-code-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 16px;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-3);
}
.wb-file {
  color: var(--ld-text-2);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.wb-code-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  padding: 14px 16px;
  align-items: center;
}
@media (min-width: 900px) {
  .wb-code-row {
    grid-template-columns: 1.3fr 1fr;
    gap: 24px;
  }
}
.wb-pre {
  margin: 0;
  overflow-x: auto;
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ld-text-1);
  font-variant-ligatures: none;
}
.code-line { display: block; }
.c-kw { color: var(--ld-syn-keyword); }
.c-fn { color: var(--ld-syn-type); }
.c-str { color: var(--ld-syn-string); }
.c-cm { color: var(--ld-syn-comment); font-style: italic; }
.c-num { color: var(--ld-syn-num); }
.wb-explain {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--ld-text-2);
}
.wb-lens-stage {
  padding: 12px;
  background: var(--ld-bg-alt);
}

/* Setup */
.setup-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
}
@media (min-width: 960px) {
  .setup-grid {
    grid-template-columns: 0.95fr 1.15fr;
    gap: 44px;
  }
}
.steps {
  list-style: none;
  margin: 0;
  padding: 0;
}
.steps li {
  display: flex;
  gap: 16px;
  padding: 18px 0;
  border-top: 1px solid var(--ld-line);
}
.steps li:last-child {
  border-bottom: 1px solid var(--ld-line);
}
.step-num {
  flex: none;
  padding-top: 2px;
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ld-brand-text);
}
.step-num::before { content: "0"; }
.steps p {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--ld-text-2);
}
.steps strong {
  color: var(--ld-text-1);
  font-weight: 600;
}
.step-link {
  margin-top: 6px;
  font-size: 13.5px;
}

.terminal {
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  overflow: hidden;
  background: var(--ld-bg-code);
}
.terminal-head {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 14px;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
}
.terminal-title {
  margin: 0 auto;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-3);
}
.terminal-copy {
  border: 1px solid var(--ld-line);
  border-radius: 5px;
  background: var(--ld-bg-elevated);
  padding: 2px 9px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ld-text-2);
  cursor: pointer;
}
.terminal-copy:hover {
  color: var(--ld-text-1);
  border-color: var(--ld-line-strong);
}
.terminal pre {
  margin: 0;
  padding: 18px 20px;
  overflow-x: auto;
}
.terminal code {
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--ld-text-1);
  font-variant-ligatures: none;
}
.terminal .c {
  color: var(--ld-syn-comment);
}
.setup-note {
  margin: 22px 0 0;
  font-size: 13.5px;
  color: var(--ld-text-2);
}
.setup-note a {
  color: var(--ld-text-1);
  text-decoration: underline;
  text-decoration-color: var(--ld-line-strong);
  text-underline-offset: 4px;
}
.setup-note a:hover {
  text-decoration-color: var(--ld-brand);
}

/* Docs Grid */
.docs-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px 16px;
  margin-bottom: 28px;
}
.docs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  border: 1px solid var(--ld-line);
  border-radius: 12px;
  background: var(--ld-line);
  overflow: hidden;
}
@media (min-width: 640px) {
  .docs-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 960px) {
  .docs-grid { grid-template-columns: repeat(3, 1fr); }
}
.doc-cell {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px;
  background: var(--ld-bg);
  text-decoration: none;
  color: inherit;
  transition: background-color 0.14s ease;
}
.doc-cell:hover {
  background: var(--ld-bg-alt);
}
.doc-cell strong {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--ld-font-display);
  font-size: 15.5px;
  font-weight: 600;
  color: var(--ld-text-1);
}
.doc-cell .arrow {
  color: var(--ld-text-3);
  transition: transform 0.15s ease, color 0.15s ease;
}
.doc-cell:hover .arrow {
  transform: translateX(3px);
  color: var(--ld-brand-text);
}
.doc-cell p {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: var(--ld-text-2);
}

/* Community */
.community-card {
  display: grid;
  gap: 24px;
  padding: 28px;
  border: 1px solid var(--ld-line);
  border-radius: 12px;
  background: var(--ld-bg-alt);
}
.community-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.community-title {
  margin: 0;
  font-family: var(--ld-font-display);
  font-size: clamp(22px, 3vw, 28px);
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ld-text-1);
}
.community-sub {
  margin: 8px 0 0;
  max-width: 52ch;
  font-size: 15px;
  line-height: 1.55;
  color: var(--ld-text-2);
}

/* Final CTA */
.final-cta {
  position: relative;
  overflow: hidden;
}
.final-glow {
  position: absolute;
  inset: 0;
  background: var(--ld-glow);
  pointer-events: none;
}
.final-cta .ld-head {
  position: relative;
  margin-bottom: 28px;
}
.final-actions {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}
</style>
