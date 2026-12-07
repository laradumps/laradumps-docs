<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import AppPreview from './AppPreview.vue'
import LensShowcase from './LensShowcase.vue'

const copied = ref(false)
const heroMode = ref('lens')

const activeChapter = ref(0)
const isPlaying = ref(true)
const progress = ref(0)

const chapters = [
  {
    id: 'home',
    tab: 'home',
    badge: '01 · Overview & Charts',
    title: 'Request peak, query latency, and issues in one view',
    description:
      'Press Alt+Shift+L on any Laravel page. See Request peak and Query latency histograms, Needs attention items, and sub-millisecond Lens footprint.',
    link: '/debug/lens',
    shortcut: 'Alt + Shift + L',
  },
  {
    id: 'queries',
    tab: 'queries',
    badge: '02 · SQL & N+1',
    title: 'Spot N+1 shapes and run inline EXPLAIN',
    description:
      'Duplicate queries group into shapes with relation hints like ->with(\'items\'). Open any query row for stack trace and database EXPLAIN output.',
    link: '/debug/lens#queries',
    shortcut: 'lens:queries',
  },
  {
    id: 'livewire',
    tab: 'livewire',
    badge: '03 · Livewire & Volt',
    title: 'Calls, Updates, Changed diffs, and component State',
    description:
      'Inspect mount and update round-trips per component, see old -> new property diffs, dispatched events, full State JSON, and hover DOM outlines.',
    link: '/debug/livewire',
    shortcut: 'lens.observers.livewire',
  },
  {
    id: 'brain',
    tab: 'brain',
    badge: '04 · Brain Workflows',
    title: 'Pipeline tasks rail with Payload & Meta inspector',
    description:
      'Step through Brain\\Workflows and standalone Brain\\Actions in execution order with per-task durations, status dots, and Payload/Meta tabs.',
    link: '/debug/brain',
    shortcut: 'app.observers.brain',
  },
  {
    id: 'dumps',
    tab: 'dumps',
    badge: '05 · Dumps & HTTP Client',
    title: 'ds() payloads and redacted HTTP calls',
    description:
      'Browse labeled ds() dumps alongside outgoing Http client requests with automatic header redaction for tokens, cookies, and API keys.',
    link: '/debug/lens#http-client',
    shortcut: 'php artisan lens:compare',
  },
]

let timer = null

function tick() {
  if (!isPlaying.value) return
  progress.value += 1.6
  if (progress.value >= 100) {
    progress.value = 0
    activeChapter.value = (activeChapter.value + 1) % chapters.length
  }
}

function selectChapter(index) {
  activeChapter.value = index
  progress.value = 0
  isPlaying.value = false
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
}

onMounted(() => {
  timer = setInterval(tick, 100)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const installCommand = 'composer require laradumps/laradumps:6.x-dev laradumps/laradumps-core:5.x-dev --dev -W'

async function copyInstall() {
  try {
    await navigator.clipboard.writeText(installCommand)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    // ignore clipboard errors
  }
}
</script>

<template>
  <div class="ld-home">
    <!-- Hero -->
    <section class="hero-wrap">
      <div class="hero-inner max-w-6xl px-6">
        <div class="hero-badges">
          <span class="pill is-brand">v5 · Open Source</span>
          <span class="pill">Desktop App + Browser Lens</span>
          <span class="pill">Livewire · Brain · MCP</span>
        </div>

        <h1 class="hero-title">
          Debug PHP &amp; Laravel<br />
          without stopping your app.
        </h1>

        <p class="hero-lead">
          Replace <code>dd()</code> with <code>ds()</code>. Inspect dumps, SQL queries, Livewire component state, Brain workflow pipelines, logs, Xdebug breakpoints, and profiles in the desktop app — or straight inside your browser with <strong>Lens</strong>.
        </p>

        <div class="hero-actions">
          <a class="btn-primary" :href="withBase('/get-started/introduction')">
            Get Started
            <span aria-hidden="true">→</span>
          </a>
          <a class="btn-secondary" :href="withBase('/debug/lens')">
            Explore Browser Lens
          </a>
          <button type="button" class="install-cmd" @click="copyInstall">
            <span class="prompt">$</span>
            <code>{{ installCommand }}</code>
            <span class="copy-state">{{ copied ? 'Copied' : 'Copy' }}</span>
          </button>
        </div>

        <!-- Hero Interactive UI Stage (faithful to current v5 Lens & App UI) -->
        <div class="hero-stage">
          <div class="stage-bar">
            <div class="stage-switch" role="tablist" aria-label="Switch LaraDumps preview">
              <button
                type="button"
                role="tab"
                :aria-selected="heroMode === 'lens'"
                :class="{ active: heroMode === 'lens' }"
                @click="heroMode = 'lens'"
              >
                Browser Lens
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="heroMode === 'app'"
                :class="{ active: heroMode === 'app' }"
                @click="heroMode = 'app'"
              >
                Desktop App
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="heroMode === 'queries'"
                :class="{ active: heroMode === 'queries' }"
                @click="heroMode = 'queries'"
              >
                SQL &amp; N+1
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="heroMode === 'brain'"
                :class="{ active: heroMode === 'brain' }"
                @click="heroMode = 'brain'"
              >
                Brain
              </button>
            </div>
            <span class="stage-meta">
              {{
                heroMode === 'lens'
                  ? 'In-browser drawer · Alt+Shift+L'
                  : heroMode === 'app'
                    ? 'Desktop App · macOS · Linux · Windows'
                    : heroMode === 'queries'
                      ? 'N+1 detection & EXPLAIN'
                      : 'Workflows & Actions pipeline'
              }}
            </span>
          </div>

          <div class="stage-frame">
            <LensShowcase v-if="heroMode === 'lens'" tab="home" />
            <AppPreview v-else-if="heroMode === 'app'" screen="home" />
            <AppPreview v-else-if="heroMode === 'queries'" screen="queries" />
            <LensShowcase v-else tab="brain" />
          </div>
        </div>
      </div>
    </section>

    <!-- Browser Lens Spotlight + Interactive Tour -->
    <section id="lens-spotlight" class="lens-section max-w-6xl px-6">
      <div class="lens-header">
        <div>
          <span class="eyebrow">Spotlight · Browser Lens</span>
          <h2>Your entire request, right inside the page.</h2>
          <p>
            No browser extensions or external tabs. When <code>APP_DEBUG=true</code> on local hosts, Lens attaches an isolated Shadow DOM drawer with 18 inspection tabs, interactive Livewire tracking, and Brain workflow pipelines. Click any tab or task inside the preview below.
          </p>
        </div>
        <div class="lens-header-actions">
          <a class="btn-secondary" :href="withBase('/debug/lens')">Read Lens docs →</a>
        </div>
      </div>

      <!-- Interactive Feature Tour Reel -->
      <div class="reel-shell">
        <div class="reel-sidebar">
          <div class="reel-controls">
            <button type="button" class="play-btn" @click="togglePlay">
              <span v-if="isPlaying">❚❚ Pause tour</span>
              <span v-else>▶ Auto-play</span>
            </button>
            <span class="reel-count">{{ String(activeChapter + 1).padStart(2, '0') }} / {{ String(chapters.length).padStart(2, '0') }}</span>
          </div>

          <button
            v-for="(ch, idx) in chapters"
            :key="ch.id"
            type="button"
            class="chapter-btn"
            :class="{ active: activeChapter === idx }"
            @click="selectChapter(idx)"
          >
            <div class="ch-top">
              <span class="ch-badge">{{ ch.badge }}</span>
              <span class="ch-shortcut">{{ ch.shortcut }}</span>
            </div>
            <strong class="ch-title">{{ ch.title }}</strong>
            <p class="ch-desc">{{ ch.description }}</p>
            <div v-if="activeChapter === idx" class="ch-progress">
              <div class="ch-progress-fill" :style="{ width: progress + '%' }"></div>
            </div>
          </button>
        </div>

        <div class="reel-stage">
          <div class="reel-stage-bar">
            <span class="reel-url">http://acme-shop.test/checkout</span>
            <span class="reel-pill-tag">Server-Timing: total;dur=42.8ms · sql;dur=24.6ms</span>
            <a class="reel-doc-link" :href="withBase(chapters[activeChapter].link)">Docs →</a>
          </div>

          <div class="reel-showcase-wrap">
            <LensShowcase
              :tab="chapters[activeChapter].tab"
              @tab-change="(t) => { const idx = chapters.findIndex((c) => c.tab === t); if (idx !== -1) selectChapter(idx) }"
            />
          </div>
        </div>
      </div>

      <!-- 4 Core Lens Highlights -->
      <div class="lens-grid">
        <a class="mini-card" :href="withBase('/debug/lens')">
          <span class="mini-kicker">01 · Zero Config</span>
          <strong>Automatic with APP_DEBUG</strong>
          <p>Runs locally inside Laravel pages on localhost, .test, .local, or configured hosts.</p>
        </a>
        <a class="mini-card" :href="withBase('/debug/livewire')">
          <span class="mini-kicker">02 · Livewire &amp; Volt</span>
          <strong>Calls, diffs, state &amp; DOM outline</strong>
          <p>Hover a component in Lens to outline it on screen and inspect Calls, Changes, and State.</p>
        </a>
        <a class="mini-card" :href="withBase('/debug/brain')">
          <span class="mini-kicker">03 · Brain</span>
          <strong>Workflows &amp; Actions pipeline</strong>
          <p>Inspect every step in execution order with status indicators, duration, Payload, and Meta.</p>
        </a>
        <a class="mini-card" :href="withBase('/debug/lens#baseline-and-compare')">
          <span class="mini-kicker">04 · Baselines &amp; CLI</span>
          <strong>Compare &amp; query from terminal</strong>
          <p>Save a baseline and run <code>php artisan lens:compare</code> or query via Artisan commands.</p>
        </a>
      </div>
    </section>

    <!-- 3-Step Quick Start (FlockPHP Pattern) -->
    <section class="quickstart-wrap max-w-6xl px-6">
      <div class="qs-box">
        <div class="qs-head">
          <span class="eyebrow">Quick Start</span>
          <h2>Running in three commands.</h2>
        </div>
        <div class="qs-grid">
          <div class="qs-step">
            <span class="qs-num">01</span>
            <strong>Install package &amp; app</strong>
            <code>{{ installCommand }}</code>
          </div>
          <div class="qs-step">
            <span class="qs-num">02</span>
            <strong>Create laradumps.yaml</strong>
            <code>php artisan ds:init</code>
          </div>
          <div class="qs-step">
            <span class="qs-num">03</span>
            <strong>Dump &amp; open Lens</strong>
            <code>ds($order); // Alt+Shift+L in browser</code>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ld-home {
  padding-bottom: 12px;
}

/* Hero */
.hero-wrap {
  padding: 56px 0 40px;
  border-bottom: 1px solid var(--ld-line);
}
.hero-inner {
  margin: 0 auto;
}
.hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
}
.pill {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-elevated);
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-2);
}
.pill.is-brand {
  border-color: color-mix(in srgb, var(--ld-brand) 42%, transparent);
  background: var(--ld-brand-soft);
  color: var(--ld-brand-text);
  font-weight: 500;
}
.hero-title {
  margin: 0;
  font-family: var(--ld-font-display);
  font-size: clamp(36px, 5.4vw, 62px);
  line-height: 1.04;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--ld-text-1);
}
.hero-lead {
  max-width: 68ch;
  margin: 20px 0 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--ld-text-2);
}
.hero-lead code {
  font-family: var(--ld-font-mono);
  font-size: 0.88em;
  padding: 1px 6px;
  border-radius: 4px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-code);
  color: var(--ld-text-1);
}
.hero-lead strong { color: var(--ld-text-1); }

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 28px;
}
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 6px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  transition: background-color 0.16s ease;
}
.btn-primary:hover { background: var(--vp-button-brand-hover-bg); }
.btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 10px 16px;
  border-radius: 6px;
  border: 1px solid var(--ld-line-strong);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-1);
  font-weight: 500;
  font-size: 14px;
  text-decoration: none;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}
.btn-secondary:hover {
  border-color: var(--ld-brand);
  background: var(--ld-bg-hover);
}
.install-cmd {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 6px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-code);
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  color: var(--ld-text-1);
  cursor: pointer;
}
.install-cmd {
  max-width: 100%;
  text-align: left;
}
.install-cmd code {
  min-width: 0;
  overflow-x: auto;
  white-space: nowrap;
  scrollbar-width: none;
}
.install-cmd:hover { border-color: var(--ld-line-strong); }
.install-cmd .prompt { color: var(--ld-brand-text); }
.install-cmd .copy-state {
  font-family: var(--ld-font-sans);
  font-size: 11px;
  font-weight: 500;
  color: var(--ld-text-3);
  padding-left: 8px;
  border-left: 1px solid var(--ld-line);
}

/* Hero Stage */
.hero-stage {
  margin-top: 38px;
  border: 1px solid var(--ld-line);
  border-radius: 12px;
  background: var(--ld-bg-alt);
  overflow: hidden;
}
.stage-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: var(--ld-bg-alt);
  border-bottom: 1px solid var(--ld-line);
}
.stage-switch {
  display: inline-flex;
  flex-wrap: wrap;
  padding: 3px;
  border-radius: 8px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg);
}
.stage-switch button {
  border: 0;
  background: transparent;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ld-text-2);
  cursor: pointer;
}
.stage-switch button.active {
  background: var(--ld-brand-soft);
  color: var(--ld-brand-text);
  font-weight: 600;
}
.stage-meta {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ld-text-3);
}
.stage-frame {
  padding: 14px;
  background: var(--ld-bg);
}

/* Lens Spotlight */
.lens-section {
  margin: 0 auto;
  padding-top: 84px;
}
.eyebrow {
  display: inline-block;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ld-brand-text);
  margin-bottom: 8px;
}
.lens-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
}
.lens-header h2 {
  margin: 0;
  font-family: var(--ld-font-display);
  font-size: clamp(26px, 3.6vw, 36px);
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--ld-text-1);
}
.lens-header p {
  max-width: 64ch;
  margin: 12px 0 0;
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--ld-text-2);
}
.lens-header code {
  font-family: var(--ld-font-mono);
  font-size: 0.86em;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-code);
}

/* Interactive Tour Reel */
.reel-shell {
  margin-top: 28px;
  display: grid;
  grid-template-columns: 1fr;
  border: 1px solid var(--ld-line);
  border-radius: 12px;
  background: var(--ld-bg-elevated);
  overflow: hidden;
}
@media (min-width: 980px) {
  .reel-shell { grid-template-columns: 330px 1fr; }
}
.reel-sidebar {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
}
@media (min-width: 980px) {
  .reel-sidebar {
    border-bottom: 0;
    border-right: 1px solid var(--ld-line);
  }
}
.reel-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid var(--ld-line);
}
.play-btn {
  border: 1px solid var(--ld-line-strong);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-1);
  border-radius: 6px;
  padding: 4px 10px;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  cursor: pointer;
}
.play-btn:hover { border-color: var(--ld-brand); }
.reel-count {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ld-text-3);
}
.chapter-btn {
  position: relative;
  text-align: left;
  border: 0;
  border-bottom: 1px solid var(--ld-line);
  background: transparent;
  padding: 12px 15px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.chapter-btn:last-child { border-bottom: 0; }
.chapter-btn:hover { background: var(--ld-bg-hover); }
.chapter-btn.active { background: var(--ld-bg-selected); }
.ch-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.ch-badge {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  font-weight: 500;
  color: var(--ld-brand-text);
}
.ch-shortcut {
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  color: var(--ld-text-3);
}
.ch-title {
  display: block;
  font-family: var(--ld-font-display);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ld-text-1);
}
.ch-desc {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ld-text-2);
}
.ch-progress {
  margin-top: 9px;
  height: 2px;
  background: var(--ld-line);
  border-radius: 999px;
  overflow: hidden;
}
.ch-progress-fill {
  height: 100%;
  background: var(--ld-brand);
  transition: width 0.1s linear;
}

.reel-stage {
  display: flex;
  flex-direction: column;
  background: #0d0d0c;
  color: #f2f2ee;
}
.reel-stage-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: #121210;
  border-bottom: 1px solid #262623;
  font-family: var(--ld-font-mono);
  font-size: 11px;
}
.reel-url { color: #aeada6; }
.reel-pill-tag { color: #4cc38a; }
.reel-doc-link { color: #f7c631; text-decoration: none; }
.reel-showcase-wrap {
  padding: 14px;
  flex: 1;
}

/* Lens 4-card strip */
.lens-grid {
  margin-top: 16px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
@media (min-width: 768px) {
  .lens-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .lens-grid { grid-template-columns: repeat(4, 1fr); }
}
.mini-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-elevated);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}
.mini-card:hover {
  border-color: var(--ld-brand);
  background: var(--ld-bg-hover);
}
.mini-kicker {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ld-brand-text);
}
.mini-card strong {
  font-family: var(--ld-font-display);
  font-size: 14.5px;
  color: var(--ld-text-1);
}
.mini-card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--ld-text-2);
}
.mini-card code { font-family: var(--ld-font-mono); font-size: 0.9em; }

/* Quick Start Bar */
.quickstart-wrap {
  margin: 0 auto;
  padding-top: 64px;
}
.qs-box {
  padding: 28px;
  border-radius: 12px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
}
.qs-head h2 {
  margin: 0;
  font-family: var(--ld-font-display);
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ld-text-1);
}
.qs-grid {
  margin-top: 20px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
@media (min-width: 768px) {
  .qs-grid { grid-template-columns: repeat(3, 1fr); }
}
.qs-step {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-elevated);
}
.qs-num {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ld-brand-text);
}
.qs-step strong {
  font-family: var(--ld-font-display);
  font-size: 14.5px;
  color: var(--ld-text-1);
}
.qs-step code {
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ld-text-2);
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--ld-bg-code);
  border: 1px solid var(--ld-line);
  overflow-x: auto;
}
</style>
