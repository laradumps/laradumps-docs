<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  tab: { type: String, default: 'home' },
  allowSwitch: { type: Boolean, default: true },
})

const emit = defineEmits(['tab-change'])

const normalizeTab = (val) => (val === 'brain' ? 'inspect' : val || 'home')

const activeTab = ref(normalizeTab(props.tab))
const inspectSub = ref(props.tab === 'brain' ? 'brain' : 'brain')

watch(
  () => props.tab,
  (val) => {
    if (!val) return
    if (val === 'brain') {
      activeTab.value = 'inspect'
      inspectSub.value = 'brain'
      return
    }
    activeTab.value = val
  }
)

function selectTab(id) {
  if (!props.allowSwitch) return
  activeTab.value = id
  emit('tab-change', id)
}

const requests = [
  { id: 'checkout', method: 'POST', path: '/checkout', status: 200, dur: '42.8ms', warn: true, idx: '1/2' },
  { id: 'cart', method: 'GET', path: '/checkout', status: 200, dur: '43.6ms', warn: false, idx: '2/2' },
]

const selectedReqId = ref('checkout')
const pickerOpen = ref(false)
const pickerEl = ref(null)
const selectedReq = computed(() => requests.find((r) => r.id === selectedReqId.value) ?? requests[0])

function chooseRequest(id) {
  selectedReqId.value = id
  pickerOpen.value = false
}

function handleOutsideClick(e) {
  if (pickerEl.value && !pickerEl.value.contains(e.target)) {
    pickerOpen.value = false
  }
}

onMounted(() => window.addEventListener('click', handleOutsideClick))
onBeforeUnmount(() => window.removeEventListener('click', handleOutsideClick))

const queryFilter = ref('')
const queriesSort = ref('order')
const openQueryId = ref('q1')
const explainDone = ref(true)
const copiedHint = ref(false)

const queriesData = [
  {
    id: 'q1',
    ms: 8.4,
    n1: 8,
    slow: false,
    hint: "->with('items')",
    file: 'app/Http/Controllers/CheckoutController.php:38',
    sql: 'select * from "order_items" where "order_items"."order_id" = 42',
    parts: [
      { t: 'select', k: 'kw' },
      { t: ' * ', k: '' },
      { t: 'from', k: 'kw' },
      { t: ' "order_items" ', k: '' },
      { t: 'where', k: 'kw' },
      { t: ' "order_items"."order_id" = ', k: '' },
      { t: '42', k: 'num' },
    ],
    trace: [
      'app/Http/Controllers/CheckoutController.php:38',
      'app/Services/OrderPresenter.php:22',
    ],
    explain: 'order_items · type: ref · key: order_items_order_id_idx · rows: 3 · Using index condition',
  },
  {
    id: 'q2',
    ms: 18.2,
    n1: 0,
    slow: true,
    hint: '',
    file: 'app/Http/Controllers/CheckoutController.php:29',
    sql: 'select * from "orders" inner join "payments" on "payments"."order_id" = "orders"."id"',
    parts: [
      { t: 'select', k: 'kw' },
      { t: ' * ', k: '' },
      { t: 'from', k: 'kw' },
      { t: ' "orders" ', k: '' },
      { t: 'inner join', k: 'kw' },
      { t: ' "payments" ', k: '' },
      { t: 'on', k: 'kw' },
      { t: ' "payments"."order_id" = "orders"."id"', k: '' },
    ],
    trace: ['app/Http/Controllers/CheckoutController.php:29'],
    explain: 'payments · type: ALL · key: null · rows: 1420 · Consider index on payments(order_id)',
  },
]

const filteredQueries = computed(() => {
  const q = queryFilter.value.trim().toLowerCase()
  const list = queriesData.filter((row) => !q || row.sql.toLowerCase().includes(q) || row.file.toLowerCase().includes(q))
  return queriesSort.value === 'duration' ? [...list].sort((a, b) => b.ms - a.ms) : list
})

async function copyHint() {
  try {
    await navigator.clipboard.writeText("->with('items')")
  } catch {}
  copiedHint.value = true
  setTimeout(() => (copiedHint.value = false), 1400)
}

const livewireFilter = ref('')
const openComponent = ref('lw-summary')
const hoveredComponent = ref(null)

const livewireItems = [
  {
    id: 'lw-summary',
    num: 1,
    action: 'update',
    name: 'App\\Livewire\\CheckoutSummary',
    summary: 'applyCoupon("BETA20")',
    events: '1 event',
    time: '14:03:22',
    calls: 'applyCoupon("BETA20")',
    oldTotal: '199.90',
    newTotal: '159.90',
    dispatched: 'cart-updated',
    stateSize: '1.4 KB',
    stateJson: '{\n  "coupon": "BETA20",\n  "itemsCount": 3,\n  "total": 15990\n}',
  },
  {
    id: 'lw-badge',
    num: 2,
    action: 'mount',
    name: 'App\\Livewire\\CartBadge',
    summary: '',
    events: '',
    time: '14:03:18',
    calls: '',
    oldTotal: '',
    newTotal: '',
    dispatched: '',
    stateSize: '312 B',
    stateJson: '{\n  "count": 3\n}',
  },
]

const filteredLivewire = computed(() => {
  const q = livewireFilter.value.trim().toLowerCase()
  return livewireItems.filter((item) => !q || item.name.toLowerCase().includes(q))
})

const selectedTaskId = ref('charge')
const inspectorTab = ref('payload')

const brainTasks = [
  {
    id: 'validate',
    name: 'ValidateInventoryTask',
    time: '4.1 ms',
    file: 'ValidateInventoryTask.php:19',
    payload: '{\n  "items": 3,\n  "in_stock": true,\n  "warehouse": "us-east-1"\n}',
    meta: '{\n  "workflow": "ProcessOrderWorkflow",\n  "attempt": 1\n}',
  },
  {
    id: 'charge',
    name: 'ChargePaymentTask',
    time: '19.8 ms',
    file: 'ChargePaymentTask.php:27',
    payload: '{\n  "order_id": 42,\n  "gateway": "stripe",\n  "amount": 15990\n}',
    meta: '{\n  "idempotency_key": "ord_42_pay",\n  "attempt": 1\n}',
  },
  {
    id: 'receipt',
    name: 'SendReceiptAction',
    time: '4.5 ms',
    file: 'SendReceiptAction.php:14',
    payload: '{\n  "to": "ada@example.com",\n  "queued": true\n}',
    meta: '{\n  "mailer": "smtp",\n  "mailable": "OrderConfirmedMail"\n}',
  },
]

const selectedTask = computed(() => brainTasks.find((t) => t.id === selectedTaskId.value) ?? brainTasks[1])

const dumpExpanded = ref(true)

const icons = {
  home: '<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" />',
  timeline: '<path d="M3 6h9M7 12h11M5 18h8" />',
  queries:
    '<ellipse cx="12" cy="5.5" rx="7.5" ry="3" /><path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" /><path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" />',
  livewire: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />',
  dumps: '<path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 6l-3 12" />',
  inspect: '<circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />',
  compare: '<path d="M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3" />',
}

const navTabs = [
  { id: 'home', label: 'Home' },
  { id: 'timeline', label: 'Timeline', count: 21 },
  { id: 'queries', label: 'Queries', count: 14, warn: '1 N+1' },
  { id: 'livewire', label: 'Livewire', count: 2 },
  { id: 'dumps', label: 'Dumps', count: 2 },
  { id: 'inspect', label: 'Inspect', count: 3 },
  { id: 'compare', label: 'Compare' },
]

const requestBars = [
  { x: 8, y: 18, w: 20, h: 22, tone: 'info', op: 0.75 },
  { x: 36, y: 10, w: 20, h: 30, tone: 'warn', op: 0.9 },
  { x: 64, y: 22, w: 20, h: 18, tone: 'info', op: 0.75 },
  { x: 92, y: 14, w: 20, h: 26, tone: 'info', op: 0.8 },
  { x: 120, y: 6, w: 20, h: 34, tone: 'warn', op: 1 },
]

const queryBars = [
  { x: 6, y: 30, w: 10, h: 10, tone: 'post', op: 0.75 },
  { x: 20, y: 26, w: 10, h: 14, tone: 'post', op: 0.75 },
  { x: 34, y: 6, w: 10, h: 34, tone: 'warn', op: 1 },
  { x: 48, y: 29, w: 10, h: 11, tone: 'post', op: 0.75 },
  { x: 62, y: 24, w: 10, h: 16, tone: 'post', op: 0.75 },
  { x: 76, y: 22, w: 10, h: 18, tone: 'warn', op: 0.85 },
]

const timelineSpans = [
  { label: 'orders · inner join payments', kind: 'SQL', ms: '18.2 ms', left: '12%', width: '42%', tone: 'warn', tag: 'slow' },
  { label: 'order_items where order_id = ?', kind: 'N+1 ×8', ms: '8.4 ms', left: '34%', width: '24%', tone: 'warn', tag: '' },
  { label: 'stripe /v1/charges', kind: 'HTTP', ms: '11.4 ms', left: '54%', width: '27%', tone: 'post', tag: '200' },
  { label: 'checkout.receipt', kind: 'View', ms: '2.4 ms', left: '84%', width: '10%', tone: 'kind', tag: '' },
]

const gates = [
  { ability: 'update-order', target: 'Order #42', source: 'OrderPolicy.php:24' },
  { ability: 'apply-coupon', target: 'Coupon BETA20', source: 'CheckoutController.php:31' },
]

const dPath = 'M95 310 143 272H527V646H239L95 534ZM192 378V498L274 562H435V356H214Z'
const sPath = 'M550 372 592 329H887L929 372V455H845V413H634V497H887L929 540V710L887 751H230L163 667H845V583H592L550 552Z'
</script>

<template>
  <div class="lens-shell" role="region" aria-label="LaraDumps Browser Lens Preview">
    <header class="lens-bar">
      <button type="button" class="lens-brand" title="LaraDumps Lens" @click="selectTab('home')">
        <svg viewBox="0 0 1024 1024" width="22" height="22" aria-hidden="true">
          <g class="ld-mark-light" transform="translate(512 512) scale(.92) translate(-512 -511.5)">
            <path fill="#383838" fill-rule="evenodd" :d="dPath" />
            <path fill="#000" :d="sPath" />
          </g>
          <g class="ld-mark-dark" transform="translate(512 512) scale(.92) translate(-512 -511.5)">
            <path fill="#F5B70A" fill-rule="evenodd" :d="dPath" />
            <path fill="#F5B70A" :d="sPath" />
          </g>
        </svg>
      </button>

      <nav class="lens-nav" role="tablist" aria-label="Lens inspection tabs">
        <button
          v-for="item in navTabs"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === item.id"
          class="lens-tab"
          :class="{ 'is-active': activeTab === item.id, 'is-locked': !allowSwitch }"
          @click="selectTab(item.id)"
        >
          <svg
            class="lens-tab-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            v-html="icons[item.id]"
          ></svg>
          <span>{{ item.label }}</span>
          <span v-if="item.count !== undefined" class="lens-tab-count">{{ item.count }}</span>
          <span v-if="item.warn" class="lens-tab-warn">{{ item.warn }}</span>
        </button>
      </nav>

      <div ref="pickerEl" class="lens-meta">
        <button
          type="button"
          class="req-picker-btn"
          aria-haspopup="listbox"
          :aria-expanded="pickerOpen"
          @click.stop="pickerOpen = !pickerOpen"
        >
          <span :class="selectedReq.method === 'POST' ? 'm-post' : 'm-get'">{{ selectedReq.method }}</span>
          <span class="req-path">{{ selectedReq.path }}</span>
          <span class="req-idx">{{ selectedReq.idx }}</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="chev" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <span class="lens-dur">{{ selectedReq.dur }}</span>

        <div v-if="pickerOpen" class="req-popover" role="listbox" aria-label="Requests on this page">
          <div class="req-pop-head">
            <span>Recent requests</span>
            <span>{{ requests.length }} total</span>
          </div>
          <button
            v-for="req in requests"
            :key="req.id"
            type="button"
            class="req-pop-row"
            :class="{ 'is-sel': req.id === selectedReqId }"
            @click="chooseRequest(req.id)"
          >
            <span class="pop-method" :class="req.method === 'POST' ? 'm-post' : 'm-get'">{{ req.method }}</span>
            <span class="pop-path">{{ req.path }}</span>
            <span v-if="req.warn" class="pop-warn-dot"></span>
            <span class="pop-status">{{ req.status }}</span>
            <span class="pop-dur">{{ req.dur }}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="lens-body">
      <div v-if="activeTab === 'home'" class="pane-pad">
        <div class="home-summary-line">
          <strong>2 requests</strong>
          <span class="mono-muted">86.4ms total</span>
        </div>

        <section>
          <h3 class="sec-heading">Needs attention <span class="sec-count">(2)</span></h3>
          <div class="inset-box">
            <button type="button" class="issue-row" @click="selectTab('queries')">
              <span class="status-dot is-warn"></span>
              <span class="issue-main">
                <span class="issue-title">N+1 ×8 · Try -&gt;with('items')</span>
                <span class="issue-sql">select * from "order_items" where "order_items"."order_id" = ?</span>
              </span>
              <span class="issue-src">CheckoutController.php:38</span>
            </button>
            <button type="button" class="issue-row" @click="selectTab('queries')">
              <span class="status-dot is-err"></span>
              <span class="issue-main">
                <span class="issue-title">Slow query, 18.20ms</span>
                <span class="issue-sql">select * from "orders" inner join "payments" on "payments"."order_id" = "orders"."id"</span>
              </span>
              <span class="issue-src">CheckoutController.php:29</span>
            </button>
          </div>
        </section>

        <section class="metric-grid">
          <button type="button" class="metric-card" @click="selectTab('queries')">
            <span class="m-lbl">Queries</span>
            <strong class="m-val is-warn">14</strong>
            <span class="m-sub">26.6ms · 1 N+1</span>
          </button>
          <button type="button" class="metric-card" @click="selectTab('dumps')">
            <span class="m-lbl">Dumps</span>
            <strong class="m-val">2</strong>
          </button>
          <button type="button" class="metric-card" @click="selectTab('livewire')">
            <span class="m-lbl">Livewire</span>
            <strong class="m-val">2</strong>
          </button>
          <span class="metric-card is-static">
            <span class="m-lbl">Logs</span>
            <strong class="m-val">0</strong>
          </span>
          <span class="metric-card is-static">
            <span class="m-lbl">Jobs</span>
            <strong class="m-val">1</strong>
          </span>
          <span class="metric-card is-static">
            <span class="m-lbl">Mail</span>
            <strong class="m-val">0</strong>
          </span>
        </section>

        <section class="chart-grid">
          <div class="chart-card">
            <div class="chart-head">
              <span class="chart-title">Request duration</span>
              <span class="chart-peak">Peak 43.6ms</span>
            </div>
            <svg viewBox="0 0 156 44" class="chart-svg" aria-hidden="true">
              <line x1="0" y1="6" x2="156" y2="6" class="grid-dash" />
              <line x1="0" y1="40" x2="156" y2="40" class="grid-base" />
              <rect
                v-for="(bar, i) in requestBars"
                :key="i"
                :x="bar.x"
                :y="bar.y"
                :width="bar.w"
                :height="bar.h"
                rx="2"
                :class="`tone-${bar.tone}`"
                :opacity="bar.op"
              />
            </svg>
          </div>
          <div class="chart-card">
            <div class="chart-head">
              <span class="chart-title">Query latency</span>
              <span class="chart-peak">Max 18.2ms</span>
            </div>
            <svg viewBox="0 0 156 44" class="chart-svg" aria-hidden="true">
              <line x1="0" y1="6" x2="156" y2="6" class="grid-dash" />
              <line x1="0" y1="40" x2="156" y2="40" class="grid-base" />
              <rect
                v-for="(bar, i) in queryBars"
                :key="i"
                :x="bar.x"
                :y="bar.y"
                :width="bar.w"
                :height="bar.h"
                rx="1.5"
                :class="`tone-${bar.tone}`"
                :opacity="bar.op"
              />
            </svg>
          </div>
        </section>
      </div>

      <div v-else-if="activeTab === 'queries'">
        <div class="subbar">
          <div class="subbar-group">
            <span><strong class="strong-mono">14</strong> queries</span>
            <span class="strong-mono">26.60 ms</span>
            <span class="soft-badge badge-warn">N+1 · 8 calls</span>
          </div>
          <div class="subbar-group">
            <input v-model="queryFilter" type="search" class="l-input" placeholder="Filter queries" aria-label="Filter queries" />
            <button type="button" class="l-btn" @click="queriesSort = queriesSort === 'order' ? 'duration' : 'order'">
              {{ queriesSort === 'order' ? 'Order' : 'Slowest' }}
            </button>
          </div>
        </div>

        <div
          v-for="row in filteredQueries"
          :key="row.id"
          class="q-row"
          :class="{ 'is-n1-row': row.n1 }"
        >
          <button type="button" class="q-summary" @click="openQueryId = openQueryId === row.id ? null : row.id">
            <span class="q-sql">
              <span v-for="(part, idx) in row.parts" :key="idx" :class="part.k ? `sql-${part.k}` : ''">{{ part.t }}</span>
            </span>
            <span class="q-ms" :class="row.slow ? 'is-err' : 'is-warn'">{{ row.ms.toFixed(2) }} ms</span>
            <span class="q-file">{{ row.file }}</span>
            <span class="q-badges">
              <span v-if="row.n1" class="soft-badge badge-warn">N+1 ×{{ row.n1 }}</span>
              <span v-if="row.slow" class="soft-badge badge-err">slow</span>
            </span>
          </button>

          <div v-if="openQueryId === row.id" class="q-detail">
            <div v-if="row.hint" class="q-hint-bar">
              <span>Suggestion:</span>
              <button type="button" class="l-btn mono-btn" @click.stop="copyHint">
                {{ copiedHint ? 'Copied' : row.hint }}
              </button>
            </div>
            <div class="two-col">
              <div class="detail-box">
                <div class="detail-heading">Trace</div>
                <div v-for="(line, i) in row.trace" :key="i" class="trace-line" :class="{ 'is-link': i === 0 }">{{ line }}</div>
              </div>
              <div class="detail-box">
                <div class="detail-head-row">
                  <span class="detail-heading">Explain</span>
                  <button type="button" class="l-btn" @click="explainDone = !explainDone">
                    {{ explainDone ? 'Hide EXPLAIN' : 'Run EXPLAIN' }}
                  </button>
                </div>
                <div v-if="explainDone" class="explain-out">{{ row.explain }}</div>
                <div v-else class="explain-muted">Run EXPLAIN to inspect scanned rows and indexes.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'timeline'">
        <div class="subbar">
          <div class="subbar-group">
            <span class="strong-text">Server 42.8 ms</span>
            <span class="muted-mono">14 queries 26.6 ms</span>
          </div>
          <div class="subbar-group mono-sm">
            <span>TTFB <strong>38 ms</strong></span>
            <span>LCP <strong>410 ms</strong></span>
          </div>
        </div>

        <div class="wf-head">
          <div class="wf-bar-wrap">
            <span class="wf-bar bar-total"></span>
            <span class="wf-lbl is-left">Total time <strong>42.8 ms</strong></span>
          </div>
        </div>
        <div class="wf-head">
          <div class="wf-bar-wrap">
            <span class="wf-bar bar-phase"></span>
            <span class="wf-lbl is-phase">Controller <strong>29.4 ms</strong></span>
          </div>
        </div>

        <div class="wf-list">
          <div v-for="(span, i) in timelineSpans" :key="i" class="wf-row">
            <span class="wf-bar" :class="`tone-bg-${span.tone}`" :style="{ left: span.left, width: span.width }"></span>
            <span class="wf-lbl" :style="{ left: span.left }">
              <span class="wf-kind">{{ span.kind }}</span>
              <span class="wf-name">{{ span.label }}</span>
              <span class="wf-ms">{{ span.ms }}</span>
              <span v-if="span.tag" class="soft-badge" :class="span.tone === 'warn' ? 'badge-warn' : 'badge-post'">{{ span.tag }}</span>
            </span>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'livewire'">
        <div class="subbar">
          <span class="strong-text">2 components</span>
          <input v-model="livewireFilter" type="search" class="l-input" placeholder="Filter components" aria-label="Filter components" />
        </div>

        <div
          v-for="item in filteredLivewire"
          :key="item.id"
          class="lw-row"
          @mouseenter="hoveredComponent = item.name"
          @mouseleave="hoveredComponent = null"
        >
          <button type="button" class="lw-summary" @click="openComponent = openComponent === item.id ? null : item.id">
            <span class="lw-num">{{ item.num }}</span>
            <span class="lw-main">
              <span class="lw-title-row">
                <span class="soft-badge" :class="item.action === 'update' ? 'badge-info' : 'badge-post'">{{ item.action }}</span>
                <strong class="lw-name">{{ item.name }}</strong>
              </span>
              <span v-if="item.summary" class="lw-call-line">{{ item.summary }}</span>
            </span>
            <span class="lw-meta-right">
              <span v-if="item.events">{{ item.events }}</span>
              <span>{{ item.time }}</span>
            </span>
          </button>

          <div v-if="openComponent === item.id" class="two-col lw-detail-pad">
            <div class="detail-box mono-box">
              <template v-if="item.calls">
                <div class="detail-heading">Calls</div>
                <div>{{ item.calls }}</div>
                <div class="detail-heading spaced">Changed</div>
                <div><span class="strong-text">total</span>: <span class="strike">{{ item.oldTotal }}</span> → <span class="post-text">{{ item.newTotal }}</span></div>
                <div class="detail-heading spaced">Dispatched</div>
                <div>{{ item.dispatched }}</div>
              </template>
              <div v-else class="explain-muted">Mounted during initial response.</div>
            </div>
            <div class="detail-box mono-box">
              <div class="detail-heading">State · {{ item.stateSize }}</div>
              <pre class="state-pre">{{ item.stateJson }}</pre>
            </div>
          </div>
        </div>

        <div v-if="hoveredComponent" class="hover-outline-bar">
          DOM outline active on page for <code>{{ hoveredComponent }}</code>
        </div>
      </div>

      <div v-else-if="activeTab === 'dumps'">
        <div class="dump-row">
          <div class="dump-head">
            <span class="soft-badge badge-info">dump</span>
            <strong class="dump-name">$cart</strong>
            <span class="dump-file">CheckoutController.php:34</span>
            <span class="dump-time">14:03:22</span>
          </div>
          <div class="dump-tree">
            <button type="button" class="tree-toggle" @click="dumpExpanded = !dumpExpanded">
              <span class="tree-caret">{{ dumpExpanded ? '▼' : '▶' }}</span>
              <span>App\DTO\CartTotals</span>
              <span class="muted-mono">{#418</span>
            </button>
            <div v-if="dumpExpanded" class="tree-children">
              <div><span class="tree-key">subtotal</span>: <span class="sql-num">199.90</span></div>
              <div><span class="tree-key">discount</span>: <span class="sql-num">40.00</span></div>
              <div><span class="tree-key">coupon</span>: <span class="sql-str">"BETA20"</span></div>
              <div><span class="tree-key">total</span>: <span class="sql-num">159.90</span></div>
            </div>
            <div>}</div>
          </div>
        </div>

        <div class="dump-row">
          <div class="dump-head">
            <span class="soft-badge badge-post">http</span>
            <strong class="dump-name">POST api.stripe.com/v1/charges</strong>
            <span class="dump-file">ChargePaymentTask.php:31</span>
            <span class="dump-time">14:03:22</span>
          </div>
          <pre class="dump-inline">{ "Authorization": "[redacted]", "status": 200 }</pre>
        </div>
      </div>

      <div v-else-if="activeTab === 'inspect'">
        <div class="inspect-subtabs">
          <button
            type="button"
            class="seg-pill"
            :class="{ 'is-sel': inspectSub === 'brain' }"
            @click="inspectSub = 'brain'"
          >
            Brain <span class="seg-count">1</span>
          </button>
          <button
            type="button"
            class="seg-pill"
            :class="{ 'is-sel': inspectSub === 'auth' }"
            @click="inspectSub = 'auth'"
          >
            Auth <span class="seg-count">2</span>
          </button>
        </div>

        <template v-if="inspectSub === 'brain'">
          <div class="brain-head">
            <span class="status-dot is-post"></span>
            <strong class="brain-name">ProcessOrderWorkflow</strong>
            <span class="brain-meta">3 tasks · CheckoutController.php:27</span>
            <span class="brain-ms">28.4 ms</span>
          </div>
          <div class="two-col brain-grid">
            <div class="detail-box">
              <div class="detail-heading">Pipeline · 3 tasks</div>
              <button
                v-for="task in brainTasks"
                :key="task.id"
                type="button"
                class="pipe-btn"
                :class="{ 'is-sel': selectedTaskId === task.id }"
                @click="selectedTaskId = task.id"
              >
                <span class="status-dot is-post"></span>
                <span class="pipe-name">{{ task.name }}</span>
                <span class="pipe-ms">{{ task.time }}</span>
              </button>
            </div>
            <div class="detail-box">
              <div class="detail-head-row">
                <strong class="insp-task-name">{{ selectedTask.name }}</strong>
                <div class="subbar-group">
                  <button
                    type="button"
                    class="l-btn"
                    :class="{ 'is-sel-btn': inspectorTab === 'payload' }"
                    @click="inspectorTab = 'payload'"
                  >
                    Payload
                  </button>
                  <button
                    type="button"
                    class="l-btn"
                    :class="{ 'is-sel-btn': inspectorTab === 'meta' }"
                    @click="inspectorTab = 'meta'"
                  >
                    Meta
                  </button>
                </div>
              </div>
              <pre class="state-pre">{{ inspectorTab === 'payload' ? selectedTask.payload : selectedTask.meta }}</pre>
            </div>
          </div>
        </template>

        <div v-else class="auth-wrap">
          <div class="auth-user-row">
            <span class="strong-text">User #42 <span class="muted-mono">(web)</span></span>
            <span class="muted-mono">ada@example.com</span>
          </div>
          <div class="inset-box">
            <div v-for="gate in gates" :key="gate.ability" class="auth-gate-row">
              <span class="soft-badge badge-post">allow</span>
              <strong class="gate-ability">{{ gate.ability }}</strong>
              <span class="muted-mono">{{ gate.target }}</span>
              <span class="gate-src">{{ gate.source }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'compare'">
        <div class="subbar">
          <span class="strong-mono">POST /checkout</span>
          <span class="muted-mono">main → feat/cart-discounts</span>
          <span class="soft-badge badge-err">+1 N+1</span>
        </div>

        <div class="cmp-grid">
          <div class="cmp-cell">
            <span class="cmp-lbl">Queries</span>
            <div class="cmp-vals"><span class="dim-num">6 →</span> <strong>14</strong> <span class="err-text">+8</span></div>
          </div>
          <div class="cmp-cell">
            <span class="cmp-lbl">N+1</span>
            <div class="cmp-vals"><span class="dim-num">0 →</span> <strong>1</strong> <span class="err-text">+1</span></div>
          </div>
          <div class="cmp-cell">
            <span class="cmp-lbl">Duration</span>
            <div class="cmp-vals"><span class="dim-num">24.1 →</span> <strong>42.8ms</strong></div>
          </div>
          <div class="cmp-cell">
            <span class="cmp-lbl">Memory</span>
            <div class="cmp-vals"><span class="dim-num">4.2 →</span> <strong>4.8 MB</strong></div>
          </div>
        </div>

        <div class="pane-pad-sm">
          <div class="sec-heading">Query shape diff</div>
          <div class="inset-box">
            <div class="diff-row">
              <span class="err-text">+</span>
              <span class="diff-sql">select * from "order_items" where "order_items"."order_id" = ?</span>
              <span class="muted-mono">0 → ×8</span>
            </div>
            <div class="diff-row">
              <span class="dim-num">=</span>
              <span class="diff-sql muted">select * from "orders" where "user_id" = ?</span>
              <span class="muted-mono">×1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lens-shell {
  --ls-bg: #fafafa;
  --ls-surface: #ffffff;
  --ls-inset: #f4f4f5;
  --ls-raised: #f4f4f5;
  --ls-popover: #ffffff;
  --ls-line: #e4e4e7;
  --ls-line-strong: #d4d4d8;
  --ls-divider: #f4f4f5;
  --ls-strong: #09090b;
  --ls-text: #18181b;
  --ls-muted: #52525b;
  --ls-faint: #71717a;
  --ls-accent: #d97706;
  --ls-accent-text: #b45309;
  --ls-info: #0284c7;
  --ls-info-soft: rgb(2 132 199 / 0.1);
  --ls-info-ring: rgb(2 132 199 / 0.25);
  --ls-post: #059669;
  --ls-post-soft: rgb(5 150 105 / 0.1);
  --ls-post-ring: rgb(5 150 105 / 0.25);
  --ls-kind: #7c3aed;
  --ls-warn: #b45309;
  --ls-warn-soft: rgb(217 119 6 / 0.1);
  --ls-warn-ring: rgb(217 119 6 / 0.28);
  --ls-err: #dc2626;
  --ls-err-soft: rgb(220 38 38 / 0.08);
  --ls-err-ring: rgb(220 38 38 / 0.25);
  --ls-sql-kw: #be123c;
  --ls-sql-str: #0369a1;
  --ls-sql-num: #b45309;

  position: relative;
  border-radius: 10px;
  border: 1px solid var(--ls-line);
  background: var(--ls-surface);
  color: var(--ls-text);
  font-family: var(--ld-font-sans);
  font-size: 12.5px;
  line-height: 1.45;
  overflow: hidden;
  text-align: left;
}

.dark .lens-shell {
  --ls-bg: #09090b;
  --ls-surface: #09090b;
  --ls-inset: #111114;
  --ls-raised: #18181b;
  --ls-popover: #18181b;
  --ls-line: #27272a;
  --ls-line-strong: #3f3f46;
  --ls-divider: #1f1f23;
  --ls-strong: #f4f4f5;
  --ls-text: #e4e4e7;
  --ls-muted: #a1a1aa;
  --ls-faint: #71717a;
  --ls-accent: #f59e0b;
  --ls-accent-text: #f59e0b;
  --ls-info: #38bdf8;
  --ls-info-soft: rgb(56 189 248 / 0.12);
  --ls-info-ring: rgb(56 189 248 / 0.25);
  --ls-post: #34d399;
  --ls-post-soft: rgb(52 211 153 / 0.12);
  --ls-post-ring: rgb(52 211 153 / 0.25);
  --ls-kind: #c084fc;
  --ls-warn: #fbbf24;
  --ls-warn-soft: rgb(251 191 36 / 0.12);
  --ls-warn-ring: rgb(251 191 36 / 0.28);
  --ls-err: #f87171;
  --ls-err-soft: rgb(248 113 113 / 0.12);
  --ls-err-ring: rgb(248 113 113 / 0.28);
  --ls-sql-kw: #fb7185;
  --ls-sql-str: #7dd3fc;
  --ls-sql-num: #fbbf24;
}

.dark .ld-mark-light { display: none; }
html:not(.dark) .ld-mark-dark { display: none; }

.lens-bar {
  position: relative;
  display: flex;
  align-items: stretch;
  height: 36px;
  background: var(--ls-surface);
  border-bottom: 1px solid var(--ls-line);
}

.lens-brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  border: 0;
  border-right: 1px solid var(--ls-line);
  background: transparent;
  cursor: pointer;
  flex: none;
}

.lens-nav {
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
}
.lens-nav::-webkit-scrollbar { display: none; }

.lens-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 9px;
  height: 100%;
  border: 0;
  background: transparent;
  color: var(--ls-muted);
  font-family: var(--ld-font-sans);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.14s ease, background-color 0.14s ease;
}
.lens-tab:hover:not(.is-locked) {
  color: var(--ls-strong);
  background: var(--ls-inset);
}
.lens-tab.is-active {
  color: var(--ls-strong);
}
.lens-tab.is-active::after {
  content: '';
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 0;
  height: 2px;
  background: var(--ls-accent);
}
.lens-tab.is-locked {
  cursor: default;
}

.lens-tab-icon {
  width: 13px;
  height: 13px;
  flex: none;
  opacity: 0.72;
}
.lens-tab.is-active .lens-tab-icon {
  color: var(--ls-accent-text);
  opacity: 1;
}

.lens-tab-count {
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  line-height: 1;
  color: var(--ls-faint);
  font-variant-numeric: tabular-nums;
}
.lens-tab.is-active .lens-tab-count {
  color: var(--ls-accent-text);
}

.lens-tab-warn {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ls-warn-soft);
  color: var(--ls-warn);
  box-shadow: inset 0 0 0 1px var(--ls-warn-ring);
  font-family: var(--ld-font-mono);
  font-size: 10px;
  font-weight: 500;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}

.lens-meta {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  border-left: 1px solid var(--ls-line);
  flex: none;
}

.req-picker-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 170px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: var(--ls-inset);
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ls-text);
  cursor: pointer;
}
.req-picker-btn:hover {
  border-color: var(--ls-line-strong);
}

.m-post { color: var(--ls-post); font-weight: 600; }
.m-get { color: var(--ls-info); font-weight: 600; }
.req-path {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ls-strong);
}
.req-idx { color: var(--ls-faint); }
.chev { color: var(--ls-faint); flex: none; }

.lens-dur {
  display: none;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ls-muted);
  font-variant-numeric: tabular-nums;
}
@media (min-width: 640px) {
  .lens-dur { display: inline; }
}

.req-popover {
  position: absolute;
  top: 40px;
  right: 8px;
  width: 280px;
  border-radius: 8px;
  border: 1px solid var(--ls-line-strong);
  background: var(--ls-popover);
  box-shadow: 0 12px 28px -8px rgb(0 0 0 / 0.35);
  overflow: hidden;
  z-index: 20;
}
.req-pop-head {
  display: flex;
  justify-content: space-between;
  padding: 7px 10px;
  border-bottom: 1px solid var(--ls-line);
  font-size: 11px;
  color: var(--ls-muted);
}
.req-pop-row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 0;
  border-bottom: 1px solid var(--ls-divider);
  background: transparent;
  text-align: left;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  cursor: pointer;
}
.req-pop-row:last-child { border-bottom: 0; }
.req-pop-row:hover { background: var(--ls-raised); }
.req-pop-row.is-sel { background: color-mix(in srgb, var(--ls-accent) 11%, transparent); }
.pop-method { width: 34px; flex: none; }
.pop-path {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ls-strong);
}
.pop-warn-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ls-warn); flex: none; }
.pop-status { color: var(--ls-faint); }
.pop-dur { width: 46px; text-align: right; color: var(--ls-muted); }

.lens-body {
  min-height: 296px;
}

.pane-pad {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.pane-pad-sm {
  padding: 10px 14px;
}

.home-summary-line {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.home-summary-line strong { color: var(--ls-strong); font-size: 13px; }
.mono-muted { font-family: var(--ld-font-mono); font-size: 11.5px; color: var(--ls-muted); }

.sec-heading {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ls-muted);
}
.sec-count { font-family: var(--ld-font-mono); color: var(--ls-strong); }

.inset-box {
  border-radius: 8px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
  overflow: hidden;
}

.issue-row {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 12px;
  border: 0;
  border-bottom: 1px solid var(--ls-divider);
  background: transparent;
  text-align: left;
  cursor: pointer;
}
.issue-row:last-child { border-bottom: 0; }
.issue-row:hover { background: var(--ls-raised); }

.status-dot {
  width: 7px;
  height: 7px;
  margin-top: 5px;
  border-radius: 50%;
  flex: none;
}
.status-dot.is-warn { background: var(--ls-warn); }
.status-dot.is-err { background: var(--ls-err); }
.status-dot.is-post { background: var(--ls-post); margin-top: 0; }

.issue-main { flex: 1; min-width: 0; }
.issue-title { display: block; font-weight: 500; color: var(--ls-strong); font-size: 12.5px; }
.issue-sql {
  display: block;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ls-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.issue-src {
  display: none;
  flex: none;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ls-faint);
}
@media (min-width: 640px) {
  .issue-src { display: inline; }
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
@media (min-width: 560px) {
  .metric-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 760px) {
  .metric-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
}

.metric-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
  text-align: left;
  cursor: pointer;
}
.metric-card:hover:not(.is-static) { border-color: var(--ls-line-strong); }
.metric-card.is-static { cursor: default; }

.m-lbl { font-size: 11px; color: var(--ls-muted); }
.m-val {
  font-family: var(--ld-font-mono);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ls-strong);
  font-variant-numeric: tabular-nums;
}
.m-val.is-warn { color: var(--ls-warn); }
.m-sub {
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  color: var(--ls-faint);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chart-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
@media (min-width: 640px) {
  .chart-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.chart-card {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
}
.chart-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 11.5px;
  margin-bottom: 6px;
}
.chart-title { color: var(--ls-muted); font-weight: 500; }
.chart-peak { font-family: var(--ld-font-mono); color: var(--ls-strong); }
.chart-svg { display: block; width: 100%; height: 44px; }
.grid-dash { stroke: var(--ls-line); stroke-dasharray: 2 3; }
.grid-base { stroke: var(--ls-line); }
.tone-info { fill: var(--ls-info); }
.tone-warn { fill: var(--ls-warn); }
.tone-post { fill: var(--ls-post); }

.subbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 14px;
  border-bottom: 1px solid var(--ls-line);
  font-size: 12px;
  color: var(--ls-muted);
}
.subbar-group { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.strong-text { color: var(--ls-strong); font-weight: 500; }
.strong-mono { font-family: var(--ld-font-mono); color: var(--ls-strong); font-weight: 500; }
.muted-mono { font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-muted); }
.mono-sm { font-family: var(--ld-font-mono); font-size: 11.5px; }
.mono-sm strong { color: var(--ls-strong); font-weight: 500; }

.soft-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 5px;
  font-family: var(--ld-font-mono);
  font-size: 10px;
  font-weight: 500;
  white-space: nowrap;
}
.badge-warn { background: var(--ls-warn-soft); color: var(--ls-warn); box-shadow: inset 0 0 0 1px var(--ls-warn-ring); }
.badge-err { background: var(--ls-err-soft); color: var(--ls-err); box-shadow: inset 0 0 0 1px var(--ls-err-ring); }
.badge-post { background: var(--ls-post-soft); color: var(--ls-post); box-shadow: inset 0 0 0 1px var(--ls-post-ring); }
.badge-info { background: var(--ls-info-soft); color: var(--ls-info); box-shadow: inset 0 0 0 1px var(--ls-info-ring); }

.l-input {
  height: 26px;
  width: 150px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
  color: var(--ls-strong);
  font-family: var(--ld-font-sans);
  font-size: 11.5px;
}
.l-input:focus { outline: none; border-color: var(--ls-accent); }

.l-btn {
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
  color: var(--ls-muted);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.l-btn:hover { color: var(--ls-strong); border-color: var(--ls-line-strong); }
.l-btn.is-sel-btn { border-color: var(--ls-line-strong); color: var(--ls-strong); background: var(--ls-raised); }
.mono-btn { font-family: var(--ld-font-mono); color: var(--ls-strong); }

.q-row { border-bottom: 1px solid var(--ls-divider); }
.q-row.is-n1-row { background: color-mix(in srgb, var(--ls-warn-soft) 32%, transparent); }

.q-summary {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 3px 12px;
  padding: 9px 14px;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
}
.q-summary:hover { background: var(--ls-inset); }

.q-sql {
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ls-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sql-kw { color: var(--ls-sql-kw); }
.sql-str { color: var(--ls-sql-str); }
.sql-num { color: var(--ls-sql-num); }
.q-ms { font-family: var(--ld-font-mono); font-size: 11.5px; text-align: right; font-variant-numeric: tabular-nums; }
.q-ms.is-warn { color: var(--ls-warn); }
.q-ms.is-err { color: var(--ls-err); }
.q-file {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: var(--ls-faint);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.q-badges { display: flex; justify-content: flex-end; gap: 4px; }

.q-detail {
  padding: 0 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.q-hint-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 7px;
  border: 1px solid var(--ls-warn-ring);
  background: var(--ls-warn-soft);
  font-size: 11.5px;
  color: var(--ls-warn);
}

.two-col {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
@media (min-width: 640px) {
  .two-col { grid-template-columns: 1fr 1fr; }
}

.detail-box {
  min-width: 0;
  padding: 10px;
  border-radius: 7px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
  font-size: 11.5px;
}
.detail-heading {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ls-muted);
  margin-bottom: 4px;
}
.detail-heading.spaced { margin-top: 8px; }
.detail-head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}
.trace-line { font-family: var(--ld-font-mono); line-height: 1.65; color: var(--ls-muted); word-break: break-all; }
.trace-line.is-link { color: var(--ls-info); }
.explain-out { font-family: var(--ld-font-mono); color: var(--ls-strong); line-height: 1.55; }
.explain-muted { color: var(--ls-muted); font-size: 11.5px; }

.wf-head {
  padding: 8px 14px;
  border-bottom: 1px solid var(--ls-divider);
}
.wf-bar-wrap { position: relative; height: 22px; display: flex; align-items: center; }
.wf-list { padding: 8px 14px; display: flex; flex-direction: column; gap: 6px; }
.wf-row { position: relative; height: 24px; display: flex; align-items: center; }
.wf-bar { position: absolute; left: 0; height: 6px; border-radius: 2px; }
.bar-total { left: 0; width: 100%; background: var(--ls-info); opacity: 0.78; }
.bar-phase { left: 28%; width: 62%; background: var(--ls-accent); opacity: 0.85; }
.tone-bg-warn { background: var(--ls-warn); }
.tone-bg-post { background: var(--ls-post); }
.tone-bg-kind { background: var(--ls-kind); }
.wf-lbl {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--ls-surface);
  font-family: var(--ld-font-mono);
  font-size: 11px;
  white-space: nowrap;
}
.wf-lbl.is-left { padding-left: 0; }
.wf-lbl.is-phase { left: 28%; }
.wf-kind { font-size: 10px; color: var(--ls-faint); }
.wf-name { color: var(--ls-strong); }
.wf-ms { color: var(--ls-muted); }

.lw-row { border-bottom: 1px solid var(--ls-divider); }
.lw-summary {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
}
.lw-summary:hover { background: var(--ls-inset); }
.lw-num { font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-faint); width: 16px; }
.lw-main { flex: 1; min-width: 0; }
.lw-title-row { display: flex; align-items: center; gap: 8px; }
.lw-name {
  font-family: var(--ld-font-mono);
  color: var(--ls-strong);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lw-call-line { display: block; margin-top: 2px; font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-muted); }
.lw-meta-right { display: flex; gap: 8px; font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-faint); flex: none; }
.lw-detail-pad { padding: 0 14px 12px; }
.mono-box { font-family: var(--ld-font-mono); line-height: 1.65; }
.strike { color: var(--ls-faint); text-decoration: line-through; }
.post-text { color: var(--ls-post); }
.state-pre { margin: 0; white-space: pre-wrap; color: var(--ls-post); font-family: var(--ld-font-mono); font-size: 11.5px; line-height: 1.55; }
.hover-outline-bar {
  padding: 6px 14px;
  background: var(--ls-inset);
  border-top: 1px solid var(--ls-divider);
  font-size: 11px;
  color: var(--ls-info);
}

.dump-row { padding: 10px 14px; border-bottom: 1px solid var(--ls-divider); }
.dump-row:last-child { border-bottom: 0; }
.dump-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 6px; font-size: 12px; }
.dump-name { font-family: var(--ld-font-mono); color: var(--ls-strong); }
.dump-file { font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-faint); }
.dump-time { margin-left: auto; font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-faint); }
.dump-tree {
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  line-height: 1.65;
}
.tree-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 0;
  padding: 0;
  background: transparent;
  font: inherit;
  color: var(--ls-strong);
  cursor: pointer;
}
.tree-caret { font-size: 10px; color: var(--ls-muted); }
.tree-children { padding-left: 16px; }
.tree-key { color: var(--ls-muted); }
.dump-inline {
  margin: 0;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--ls-line);
  background: var(--ls-inset);
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ls-muted);
  overflow-x: auto;
}

.inspect-subtabs {
  display: flex;
  gap: 6px;
  padding: 7px 14px;
  border-bottom: 1px solid var(--ls-line);
}
.seg-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ls-muted);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.seg-pill:hover { color: var(--ls-strong); background: var(--ls-raised); }
.seg-pill.is-sel {
  border-color: var(--ls-line-strong);
  background: var(--ls-raised);
  color: var(--ls-strong);
}
.seg-count { font-family: var(--ld-font-mono); font-size: 10px; opacity: 0.75; }

.brain-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--ls-divider);
}
.brain-name { font-family: var(--ld-font-mono); color: var(--ls-strong); }
.brain-meta { font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-faint); }
.brain-ms { margin-left: auto; font-family: var(--ld-font-mono); color: var(--ls-muted); }
.brain-grid { padding: 10px 14px; }
@media (min-width: 640px) {
  .brain-grid { grid-template-columns: 0.92fr 1.08fr; }
}
.pipe-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  text-align: left;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ls-text);
  cursor: pointer;
}
.pipe-btn:hover { background: var(--ls-raised); }
.pipe-btn.is-sel {
  border-color: var(--ls-line-strong);
  background: color-mix(in srgb, var(--ls-accent) 11%, transparent);
}
.pipe-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pipe-ms { color: var(--ls-faint); flex: none; }
.insp-task-name { font-family: var(--ld-font-mono); color: var(--ls-strong); font-size: 12px; }

.auth-wrap { padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; }
.auth-user-row { display: flex; justify-content: space-between; align-items: center; }
.auth-gate-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--ls-divider);
  font-size: 12px;
}
.auth-gate-row:last-child { border-bottom: 0; }
.gate-ability { font-family: var(--ld-font-mono); color: var(--ls-strong); }
.gate-src { margin-left: auto; font-family: var(--ld-font-mono); font-size: 11px; color: var(--ls-faint); }

.cmp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--ls-divider);
  border-bottom: 1px solid var(--ls-line);
}
@media (min-width: 640px) {
  .cmp-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
.cmp-cell { padding: 10px 12px; background: var(--ls-surface); }
.cmp-lbl { display: block; font-size: 11px; color: var(--ls-faint); }
.cmp-vals { margin-top: 2px; font-family: var(--ld-font-mono); }
.cmp-vals strong { color: var(--ls-strong); }
.dim-num { color: var(--ls-faint); }
.err-text { color: var(--ls-err); font-weight: 600; }

.diff-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--ls-divider);
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
}
.diff-row:last-child { border-bottom: 0; }
.diff-sql { flex: 1; min-width: 0; color: var(--ls-strong); overflow-wrap: anywhere; }
.diff-sql.muted { color: var(--ls-muted); }
</style>
