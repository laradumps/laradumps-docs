<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import LensShowcase from './LensShowcase.vue'

const installCommands = {
  laravel: 'composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W',
  php: 'composer require laradumps/laradumps-core:5.x-dev --dev -W',
}

const activeRuntime = ref('laravel')
const copied = ref(false)
const activeSceneId = ref('home')
const lensTab = ref('home')

const installCommand = computed(() => installCommands[activeRuntime.value])

async function copyInstall() {
  try {
    await navigator.clipboard.writeText(installCommand.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {}
}

const scenarioTabs = [
  { id: 'home', label: 'Overview & Attention', lens: 'home' },
  { id: 'queries', label: 'SQL & N+1', lens: 'queries' },
  { id: 'timeline', label: 'Timeline', lens: 'timeline' },
  { id: 'inspect', label: 'Livewire & Brain', lens: 'inspect' },
  { id: 'dumps', label: 'ds() Dumps', lens: 'dumps' },
  { id: 'compare', label: 'Branch Compare', lens: 'compare' },
]

const scenes = {
  home: {
    meta: 'Press Alt+Shift+L on any local Laravel page',
    file: 'app/Http/Controllers/CheckoutController.php',
    lang: 'PHP',
    explain: 'Home surfaces Needs attention first, request metrics, and latency histograms.',
    linkLabel: 'LaraDumps Lens overview',
    href: '/debug/lens',
    lines: [
      [{ t: 'public function ', c: 'kw' }, { t: 'store', c: 'fn' }, { t: '(CheckoutRequest $request)', c: '' }],
      [{ t: '{', c: '' }],
      [{ t: '    $orders = Order::where(', c: '' }, { t: "'user_id'", c: 'str' }, { t: ', $id)->get();', c: '' }],
      [{ t: '', c: '' }],
      [{ t: '    ', c: '' }, { t: 'ds', c: 'fn' }, { t: '($cart)->', c: '' }, { t: 'label', c: 'fn' }, { t: '(', c: '' }, { t: "'checkout-totals'", c: 'str' }, { t: ');', c: '' }],
      [{ t: '', c: '' }],
      [{ t: '    ', c: '' }, { t: 'return', c: 'kw' }, { t: ' $this->process($orders);', c: '' }],
      [{ t: '}', c: '' }],
    ],
  },
  queries: {
    meta: 'Open a query row for Trace, ->with() hint, and inline EXPLAIN',
    file: 'app/Http/Controllers/CheckoutController.php',
    lang: 'SQL + Trace',
    explain: 'Duplicate shapes group automatically with line trace and eager-load suggestion.',
    linkLabel: 'Queries & N+1',
    href: '/debug/lens#queries',
    lines: [
      [{ t: '// Triggered inside CheckoutController.php:38', c: 'cm' }],
      [{ t: 'foreach', c: 'kw' }, { t: ' ($orders ', c: '' }, { t: 'as', c: 'kw' }, { t: ' $order) {', c: '' }],
      [{ t: '    $subtotal += $order->items->sum(', c: '' }, { t: "'price'", c: 'str' }, { t: ');', c: '' }],
      [{ t: '}', c: '' }],
      [{ t: '', c: '' }],
      [{ t: '// Fix suggested by Lens:', c: 'cm' }],
      [{ t: "// Order::with('items')->...", c: 'cm' }],
    ],
  },
  timeline: {
    meta: 'Timeline spans server phases, SQL queries, HTTP calls, and Web Vitals',
    file: 'Server-Timing + Span Waterfall',
    lang: 'Trace',
    explain: 'Unified waterfall of server phases, SQL queries, HTTP calls, and Browser Web Vitals.',
    linkLabel: 'Timeline',
    href: '/debug/lens#tabs',
    lines: [
      [{ t: '// Automatic instrumentation with APP_DEBUG=true', c: 'cm' }],
      [{ t: '1. Bootstrap + Middleware   ', c: '' }, { t: '13.4 ms', c: 'num' }],
      [{ t: '2. Controller + ', c: '' }, { t: '14', c: 'num' }, { t: ' SQL      ', c: '' }, { t: '24.6 ms', c: 'num' }],
      [{ t: '3. Response + Views          ', c: '' }, { t: '4.8 ms', c: 'num' }],
    ],
  },
  inspect: {
    meta: 'Livewire state diffs & Brain workflow rail live inside Lens',
    file: 'app/Brain/Checkout/ProcessOrderWorkflow.php',
    lang: 'Brain / Auth',
    explain: 'Inspect Brain workflow tasks with Payload & Meta alongside Auth gate checks.',
    linkLabel: 'Brain Workflows',
    href: '/debug/brain',
    lines: [
      [{ t: 'class ', c: 'kw' }, { t: 'ProcessOrderWorkflow ', c: 'fn' }, { t: 'extends ', c: 'kw' }, { t: 'Workflow', c: '' }],
      [{ t: '{', c: '' }],
      [{ t: '    protected array $tasks = [', c: '' }],
      [{ t: '        ValidateInventoryTask::class,', c: '' }],
      [{ t: '        ChargePaymentTask::class,', c: '' }],
      [{ t: '        SendReceiptAction::class,', c: '' }],
      [{ t: '    ];', c: '' }],
      [{ t: '}', c: '' }],
    ],
  },
  livewire: {
    meta: 'Livewire component Calls, Changed diffs, State JSON, and DOM outline',
    file: 'app/Livewire/CheckoutSummary.php',
    lang: 'Livewire',
    explain: 'Hover any component in Lens to highlight it on screen and inspect property diffs.',
    linkLabel: 'Livewire & Volt',
    href: '/debug/livewire',
    lines: [
      [{ t: 'public function ', c: 'kw' }, { t: 'applyCoupon', c: 'fn' }, { t: '(string $code)', c: '' }],
      [{ t: '{', c: '' }],
      [{ t: '    $this->total = $this->cart->discount($code);', c: '' }],
      [{ t: '    $this->', c: '' }, { t: 'dispatch', c: 'fn' }, { t: '(', c: '' }, { t: "'cart-updated'", c: 'str' }, { t: ');', c: '' }],
      [{ t: '}', c: '' }],
    ],
  },
  dumps: {
    meta: 'Structured ds() dump trees without halting response execution',
    file: 'app/Http/Controllers/CheckoutController.php',
    lang: 'PHP',
    explain: 'Every ds() call arrives with collapsible object trees, file:line links, and redacted HTTP logs.',
    linkLabel: 'PHP & Laravel Helpers',
    href: '/debug/php',
    lines: [
      [{ t: '$cart = $this->cartService->calculate($request);', c: '' }],
      [{ t: '', c: '' }],
      [{ t: 'ds', c: 'fn' }, { t: '($cart)->', c: '' }, { t: 'label', c: 'fn' }, { t: '(', c: '' }, { t: "'checkout-totals'", c: 'str' }, { t: ');', c: '' }],
      [{ t: '', c: '' }],
      [{ t: 'return', c: 'kw' }, { t: ' response()->json($cart);', c: '' }],
    ],
  },
  compare: {
    meta: 'Save baselines and check branch regressions before committing',
    file: 'Artisan CLI · lens:compare',
    lang: 'Shell',
    explain: 'Compare query count, new N+1s, duration, and memory peak against any saved branch baseline.',
    linkLabel: 'Baselines & Compare',
    href: '/debug/lens',
    lines: [
      [{ t: '# Save a baseline on main, switch branch, then compare:', c: 'cm' }],
      [{ t: '$ php artisan lens:compare latest main', c: '' }],
      [{ t: '', c: '' }],
      [{ t: '# Pull full AI context for a request:', c: 'cm' }],
      [{ t: '$ php artisan lens:queries latest', c: '' }],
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

const docLinks = [
  {
    title: 'Getting Started',
    href: '/get-started/installation',
    description: 'Install the desktop app, add laradumps/laradumps via Composer, and run php artisan ds:init.',
  },
  {
    title: 'Desktop App & CLI',
    href: '/get-started/the-app',
    description: 'Inspect live dumps, switch theme skins, filter history, and query Lens runs via Artisan commands.',
  },
  {
    title: 'LaraDumps Lens',
    href: '/debug/lens',
    description: 'Built-in Shadow DOM inspector for every HTTP request, N+1 hints, EXPLAIN, and Server-Timing.',
  },
  {
    title: 'Livewire & Brain',
    href: '/debug/livewire',
    description: 'Track component state diffs with DOM outlines and inspect step-by-step Brain workflows and actions.',
  },
  {
    title: 'Profiler & Xdebug',
    href: '/debug/profiler',
    description: 'Flame graphs via xhprof, SQL bottleneck detection, and IDE-free step debugging with live watches.',
  },
  {
    title: 'MCP Server & SDKs',
    href: '/debug/mcp-server',
    description: 'Query request telemetry via Artisan or connect Claude Code and Cursor through the built-in MCP server.',
  },
]
</script>

<template>
  <div class="ld-home">
    <section class="hero-wrap">
      <div class="hero-inner max-w-6xl px-6">
        <p class="hero-kicker">MIT Open Source · macOS, Windows &amp; Linux</p>

        <h1 class="hero-title">
          Debug PHP &amp; Laravel<br />
          without stopping your app.
        </h1>

        <p class="hero-lead">
          Replace <code>dd()</code> with <code>ds()</code>. Inspect dumps, SQL queries, Livewire state, Inertia visits, Brain workflows, and Xdebug profiles in the desktop app or straight inside your browser with <strong>LaraDumps Lens</strong>.
        </p>

        <div class="hero-actions">
          <a class="btn-primary" :href="withBase('/get-started/introduction')">
            Get Started
            <span aria-hidden="true">→</span>
          </a>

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
            <span class="install-cmd">
              <span class="prompt">$</span>
              <code>{{ installCommand }}</code>
            </span>
            <button type="button" class="copy-btn" @click="copyInstall">
              {{ copied ? 'Copied' : 'Copy' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="wb-section max-w-6xl px-6">
      <div class="wb-header">
        <div class="wb-tabs" role="tablist" aria-label="Interactive scenarios">
          <button
            v-for="tab in scenarioTabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="wb-tab"
            :class="{ 'is-active': lensTab === tab.lens || (tab.lens === 'inspect' && activeSceneId === 'livewire') }"
            :aria-selected="lensTab === tab.lens"
            @click="selectScenario(tab)"
          >
            {{ tab.label }}
          </button>
        </div>
        <span class="wb-meta">{{ currentScene.meta }}</span>
      </div>

      <div class="wb-frame">
        <div class="wb-code-pane">
          <div class="pane-head">
            <span class="pane-file">{{ currentScene.file }}</span>
            <span>{{ currentScene.lang }}</span>
          </div>
          <pre class="code-body"><code><span v-for="(line, li) in currentScene.lines" :key="li" class="code-line"><span v-for="(tok, ti) in line" :key="ti" :class="tok.c ? `c-${tok.c}` : ''">{{ tok.t }}</span><span v-if="!line.length">&nbsp;</span></span></code></pre>
          <div class="code-note">
            <span>{{ currentScene.explain }}</span>
            <a :href="withBase(currentScene.href)">{{ currentScene.linkLabel }} →</a>
          </div>
        </div>

        <div class="wb-lens-pane">
          <LensShowcase :tab="lensTab" @tab-change="syncFromLens" />
        </div>
      </div>
    </section>

    <section class="docs-section max-w-6xl px-6">
      <div class="docs-head">
        <h2>Explore the documentation</h2>
        <a :href="withBase('/debug/reference-sheet')">Full reference →</a>
      </div>

      <div class="docs-grid">
        <a
          v-for="doc in docLinks"
          :key="doc.href"
          class="doc-cell"
          :href="withBase(doc.href)"
        >
          <strong>{{ doc.title }} <span>→</span></strong>
          <p>{{ doc.description }}</p>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ld-home {
  padding-bottom: 12px;
}

.hero-wrap {
  padding: 40px 0 30px;
}
@media (min-width: 768px) {
  .hero-wrap { padding: 56px 0 36px; }
}
.hero-inner {
  margin: 0 auto;
}
.hero-kicker {
  margin: 0 0 12px;
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ld-text-3);
}
.hero-title {
  margin: 0;
  max-width: 18ch;
  font-family: var(--ld-font-display);
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.07;
  font-weight: 700;
  letter-spacing: -0.035em;
  color: var(--ld-text-1);
}
.hero-lead {
  max-width: 60ch;
  margin: 16px 0 0;
  font-size: 16px;
  line-height: 1.62;
  color: var(--ld-text-2);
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
.hero-lead strong {
  color: var(--ld-text-1);
  font-weight: 600;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 10px;
  margin-top: 24px;
}
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 18px;
  border-radius: 7px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.15s ease;
}
.btn-primary:hover {
  background: var(--vp-button-brand-hover-bg);
}

.install-box {
  display: flex;
  align-items: center;
  max-width: 100%;
  min-height: 40px;
  border: 1px solid var(--ld-line);
  border-radius: 7px;
  background: var(--ld-bg-code);
  overflow: hidden;
}
.install-tabs {
  display: flex;
  align-self: stretch;
  border-right: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  flex: none;
}
.install-tab {
  border: 0;
  background: transparent;
  padding: 0 10px;
  font-family: var(--ld-font-sans);
  font-size: 12px;
  font-weight: 500;
  color: var(--ld-text-3);
  cursor: pointer;
}
.install-tab.is-active {
  background: var(--ld-bg-elevated);
  color: var(--ld-text-1);
}
.install-cmd {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 0 12px;
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ld-text-1);
  overflow-x: auto;
  white-space: nowrap;
  scrollbar-width: none;
}
.install-cmd::-webkit-scrollbar { display: none; }
.install-cmd .prompt {
  color: var(--ld-brand-text);
  user-select: none;
}
.copy-btn {
  align-self: stretch;
  border: 0;
  border-left: 1px solid var(--ld-line);
  background: transparent;
  padding: 0 12px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ld-text-2);
  cursor: pointer;
  flex: none;
}
.copy-btn:hover {
  background: var(--ld-bg-hover);
  color: var(--ld-text-1);
}

.wb-section {
  margin: 0 auto;
}
.wb-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin-bottom: 12px;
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
  padding: 5px 11px;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ld-text-2);
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.14s ease, background-color 0.14s ease;
}
.wb-tab:hover {
  color: var(--ld-text-1);
}
.wb-tab.is-active {
  background: var(--ld-bg-elevated);
  color: var(--ld-text-1);
  box-shadow: inset 0 0 0 1px var(--ld-line-strong);
}
.wb-meta {
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-3);
}

.wb-frame {
  display: grid;
  grid-template-columns: 1fr;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  background: var(--ld-bg-elevated);
  overflow: hidden;
}
@media (min-width: 980px) {
  .wb-frame {
    grid-template-columns: 0.84fr 1.16fr;
  }
}

.wb-code-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--ld-bg-code);
  border-bottom: 1px solid var(--ld-line);
}
@media (min-width: 980px) {
  .wb-code-pane {
    border-bottom: 0;
    border-right: 1px solid var(--ld-line);
  }
}

.pane-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-3);
}
.pane-file {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ld-text-2);
}

.code-body {
  flex: 1;
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ld-text-1);
  font-variant-ligatures: none;
}
.code-line {
  display: block;
}
.c-kw { color: var(--ld-syn-keyword); }
.c-fn { color: var(--ld-syn-type); }
.c-str { color: var(--ld-syn-string); }
.c-cm { color: var(--ld-syn-comment); font-style: italic; }
.c-num { color: var(--ld-syn-num); }

.code-note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
  font-size: 12px;
  color: var(--ld-text-2);
}
.code-note a {
  color: var(--ld-brand-text);
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
}
.code-note a:hover {
  text-decoration: underline;
}

.wb-lens-pane {
  min-width: 0;
  padding: 10px;
  background: var(--ld-bg-alt);
}

.docs-section {
  margin: 0 auto;
  padding-top: 56px;
}
.docs-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 16px;
}
.docs-head h2 {
  margin: 0;
  font-family: var(--ld-font-display);
  font-size: clamp(20px, 2.5vw, 24px);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ld-text-1);
}
.docs-head a {
  font-size: 13px;
  font-weight: 500;
  color: var(--ld-text-2);
  text-decoration: none;
}
.docs-head a:hover {
  color: var(--ld-brand-text);
}

.docs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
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
  gap: 6px;
  padding: 20px;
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
  font-size: 15px;
  font-weight: 600;
  color: var(--ld-text-1);
}
.doc-cell strong span {
  color: var(--ld-text-3);
  transition: transform 0.15s ease, color 0.15s ease;
}
.doc-cell:hover strong span {
  transform: translateX(3px);
  color: var(--ld-brand-text);
}
.doc-cell p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--ld-text-2);
}
</style>
