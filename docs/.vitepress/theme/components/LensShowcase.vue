<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  tab: { type: String, default: 'home' },
  allowSwitch: { type: Boolean, default: true },
})

const emit = defineEmits(['tab-change'])

const activeTab = ref(props.tab)
watch(
  () => props.tab,
  (val) => {
    if (val) activeTab.value = val
  }
)

function selectTab(t) {
  if (!props.allowSwitch) return
  activeTab.value = t
  emit('tab-change', t)
}

const livewireFilter = ref('')
const openComponent = ref('lw-summary')
const hoveredComponent = ref(null)

const brainOpen = ref(true)
const selectedTaskId = ref('charge')
const inspectorTab = ref('payload')

const brainTasks = [
  {
    id: 'validate',
    name: 'ValidateInventoryTask',
    status: 'processed',
    time: '4.1 ms',
    file: 'app/Brain/Checkout/Tasks/ValidateInventoryTask.php:19',
    payload: { items: 3, in_stock: true, warehouse: 'us-east-1' },
    meta: { microtime: 1733429049.11, attempt: 1, workflow: 'ProcessOrderWorkflow' },
  },
  {
    id: 'charge',
    name: 'ChargePaymentTask',
    status: 'processed',
    time: '19.8 ms',
    file: 'app/Brain/Checkout/Tasks/ChargePaymentTask.php:27',
    payload: { order_id: 42, gateway: 'stripe', amount: 17990, currency: 'USD' },
    meta: { microtime: 1733429049.18, attempt: 1, idempotency_key: 'ord_42_pay' },
  },
  {
    id: 'receipt',
    name: 'SendReceiptAction',
    status: 'processed',
    time: '4.5 ms',
    file: 'app/Brain/Checkout/Actions/SendReceiptAction.php:14',
    payload: { to: 'ada@example.com', mailable: 'OrderConfirmedMail', queued: true },
    meta: { microtime: 1733429049.21, attempt: 1, mailer: 'smtp' },
  },
]

const selectedTask = computed(() => brainTasks.find((t) => t.id === selectedTaskId.value) ?? brainTasks[1])

const openQueryId = ref('q1')
const explainDone = ref(false)
const copiedHint = ref(false)

function runExplain() {
  explainDone.value = true
}

async function copyHint() {
  try {
    await navigator.clipboard.writeText("->with('items')")
  } catch {}
  copiedHint.value = true
  setTimeout(() => (copiedHint.value = false), 1400)
}

const icons = {
  home: '<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" />',
  timeline: '<path d="M3 6h9M7 12h11M5 18h8" />',
  queries:
    '<ellipse cx="12" cy="5.5" rx="7.5" ry="3" /><path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" /><path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" />',
  livewire: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />',
  brain:
    '<circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.3 10.9l7.4-3.8M8.3 13.1l7.4 3.8" />',
  dumps: '<path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 6l-3 12" />',
  jobs: '<path d="M12 3L3 8l9 5 9-5-9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 18l9 5 9-5" />',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l3 2" />',
}

const navTabs = [
  { id: 'home', label: 'Home' },
  { id: 'timeline', label: 'Timeline', count: 21, static: true },
  { id: 'queries', label: 'Queries', count: 14, warn: '1 N+1' },
  { id: 'livewire', label: 'Livewire', count: 2 },
  { id: 'brain', label: 'Brain', count: 1 },
  { id: 'dumps', label: 'Dumps', count: 2 },
  { id: 'jobs', label: 'Jobs', count: 1, static: true },
  { id: 'history', label: 'History', static: true },
]

const requestBars = [
  { x: 0, h: 16, c: '#38bdf8', o: 0.72 },
  { x: 16, h: 22, c: '#38bdf8', o: 0.72 },
  { x: 32, h: 14, c: '#38bdf8', o: 0.72 },
  { x: 48, h: 28, c: '#38bdf8', o: 0.72 },
  { x: 64, h: 19, c: '#38bdf8', o: 0.72 },
  { x: 80, h: 48, c: '#fbbf24', o: 0.85 },
  { x: 96, h: 24, c: '#38bdf8', o: 0.72 },
  { x: 112, h: 68, c: '#fbbf24', o: 1 },
  { x: 128, h: 20, c: '#38bdf8', o: 0.72 },
  { x: 144, h: 30, c: '#38bdf8', o: 0.72 },
]

const queryBars = [
  { x: 0, h: 10, c: '#34d399' },
  { x: 14, h: 14, c: '#34d399' },
  { x: 28, h: 9, c: '#34d399' },
  { x: 42, h: 12, c: '#34d399' },
  { x: 56, h: 28, c: '#fbbf24' },
  { x: 70, h: 11, c: '#34d399' },
  { x: 84, h: 64, c: '#fbbf24' },
  { x: 98, h: 16, c: '#34d399' },
  { x: 112, h: 13, c: '#34d399' },
  { x: 126, h: 18, c: '#34d399' },
  { x: 140, h: 11, c: '#34d399' },
]
</script>

<template>
  <div class="lens-shell" role="region" aria-label="LaraDumps Browser Lens Preview">
    <header class="lens-bar">
      <div class="lens-brand" title="LaraDumps Lens">
        <svg viewBox="0 0 1024 1024" width="22" height="22" aria-hidden="true" focusable="false">
          <rect width="1024" height="1024" rx="170" fill="#0D0D0C" />
          <circle cx="160" cy="110" r="34" fill="#5A5A54" />
          <circle cx="235" cy="110" r="34" fill="#5A5A54" />
          <circle cx="310" cy="110" r="34" fill="#F5B70A" />
          <g transform="translate(512 566) scale(.92) translate(-512 -511.5)">
            <path fill="#C48A00" fill-rule="evenodd" d="M95 310 143 272H527V646H239L95 534ZM192 378V498L274 562H435V356H214Z" />
            <path fill="#F5B70A" d="M550 372 592 329H887L929 372V455H845V413H634V497H887L929 540V710L887 751H230L163 667H845V583H592L550 552Z" />
            <path fill="#E3342F" d="M163 667H845V751H230Z" />
          </g>
        </svg>
      </div>

      <nav class="lens-nav" role="tablist" aria-label="Lens inspection tabs">
        <button
          v-for="item in navTabs"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === item.id"
          class="lens-tab"
          :class="{ 'is-active': activeTab === item.id, 'is-static': !allowSwitch || item.static }"
          @click="!item.static && selectTab(item.id)"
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

      <div class="lens-meta">
        <span class="lens-req-pill">
          <span class="req-method">GET</span>
          <span class="req-path">/checkout</span>
          <span class="req-count">1/1</span>
          <svg class="lens-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </span>
        <span class="lens-actions" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6" /></svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </span>
      </div>
    </header>

    <div class="lens-body">
      <div v-if="activeTab === 'home'" class="tab-pane p-home">
        <div class="home-title-row">
          <strong>1 request</strong>
          <span class="muted mono">42.8ms total</span>
        </div>

        <section>
          <h3 class="sec-title">Needs attention <b>(2)</b></h3>
          <ul class="issue-list">
            <li>
              <button type="button" class="issue-btn" @click="selectTab('queries')">
                <span class="dot is-warn"></span>
                <span class="issue-text">
                  <strong>N+1, ran 8 times · Try -&gt;with('items')</strong>
                  <span class="issue-sql">select * from `order_items` where `order_items`.`order_id` = ?</span>
                </span>
                <span class="issue-src">CheckoutController.php:38</span>
              </button>
            </li>
            <li>
              <button type="button" class="issue-btn" @click="selectTab('queries')">
                <span class="dot is-warn"></span>
                <span class="issue-text">
                  <strong>Slow query, 18.20ms</strong>
                  <span class="issue-sql">select * from `orders` inner join `payments` on `payments`.`order_id` = `orders`.`id`</span>
                </span>
                <span class="issue-src">CheckoutController.php:29</span>
              </button>
            </li>
          </ul>
        </section>

        <section class="home-metrics">
          <button type="button" class="m-card" @click="selectTab('queries')">
            <span class="m-label">Queries</span>
            <strong class="m-val is-warn">14</strong>
            <span class="m-note">24.6ms · 1 N+1 · 2 slow</span>
          </button>
          <button type="button" class="m-card" @click="selectTab('dumps')">
            <span class="m-label">Dumps</span>
            <strong class="m-val">2</strong>
          </button>
          <button type="button" class="m-card" @click="selectTab('livewire')">
            <span class="m-label">Livewire</span>
            <strong class="m-val">2</strong>
          </button>
          <button type="button" class="m-card" @click="selectTab('brain')">
            <span class="m-label">Brain</span>
            <strong class="m-val">1</strong>
          </button>
          <span class="m-card is-static">
            <span class="m-label">Logs</span>
            <strong class="m-val">0</strong>
          </span>
          <span class="m-card is-static">
            <span class="m-label">Jobs</span>
            <strong class="m-val">1</strong>
          </span>
        </section>

        <div class="home-charts">
          <div class="chart-card">
            <div class="chart-head">
              <span class="chart-label">Request duration</span>
              <span class="chart-nums"><strong>Peak 42.8ms</strong> <span class="muted">Avg 19.2ms</span></span>
            </div>
            <svg viewBox="0 0 156 76" class="chart-svg" aria-hidden="true">
              <line x1="0" y1="6" x2="156" y2="6" stroke="#27272a" stroke-dasharray="2 3" />
              <line x1="0" y1="46" x2="156" y2="46" stroke="#3f3f46" stroke-dasharray="3 3" />
              <line x1="0" y1="74" x2="156" y2="74" stroke="#27272a" />
              <rect
                v-for="(bar, i) in requestBars"
                :key="i"
                :x="bar.x"
                :y="74 - bar.h"
                width="10"
                :height="bar.h"
                rx="2"
                :fill="bar.c"
                :opacity="bar.o"
              />
            </svg>
            <div class="chart-foot">
              <span class="truncate">Peak: #8 GET /checkout</span>
              <span>42.8ms</span>
            </div>
          </div>

          <div class="chart-card">
            <div class="chart-head">
              <span class="chart-label">Query latency</span>
              <span class="chart-nums"><strong>Max 18.2ms</strong> <span class="muted">p95 14.1ms</span></span>
            </div>
            <svg viewBox="0 0 156 76" class="chart-svg" aria-hidden="true">
              <line x1="0" y1="6" x2="156" y2="6" stroke="#27272a" stroke-dasharray="2 3" />
              <line x1="0" y1="54" x2="156" y2="54" stroke="#3f3f46" stroke-dasharray="3 3" />
              <line x1="0" y1="74" x2="156" y2="74" stroke="#27272a" />
              <rect
                v-for="(bar, i) in queryBars"
                :key="i"
                :x="bar.x"
                :y="74 - bar.h"
                width="8"
                :height="bar.h"
                rx="1.5"
                :fill="bar.c"
                opacity="0.85"
              />
            </svg>
            <div class="chart-foot">
              <span class="truncate">Slowest: select * from `order_items` where `order_id` = ?</span>
              <span>18.2ms</span>
            </div>
          </div>
        </div>

        <footer class="home-foot">
          <span class="foot-dot"></span>
          <span>Lens footprint <strong>&lt;1ms</strong></span>
          <span>·</span>
          <span>~0.6 KB HTML injected</span>
          <span>·</span>
          <span>Shadow DOM isolated</span>
        </footer>
      </div>

      <div v-else-if="activeTab === 'queries'" class="tab-pane p-queries">
        <div class="q-toolbar">
          <div class="q-summary">
            <span><strong>14</strong> queries</span>
            <span><strong class="mono">24.60 ms</strong> total</span>
            <span class="q-n1-note"><span class="n1-dot"></span><strong>N+1</strong> in CheckoutController.php:38 · 8 calls</span>
          </div>
          <div class="q-tools">
            <span class="conn-badge">mysql</span>
            <span class="sort-chip">Sort: Order</span>
          </div>
        </div>

        <div class="q-list">
          <div class="q-row is-n1">
            <button type="button" class="q-row-btn" @click="openQueryId = openQueryId === 'q1' ? null : 'q1'">
              <span class="q-sql">
                <span class="sql-kw">select</span> * <span class="sql-kw">from</span> `order_items` <span class="sql-kw">where</span> `order_items`.`order_id` = <span class="sql-num">42</span> <span class="sql-kw">and</span> `deleted_at` <span class="sql-kw">is null</span>
              </span>
              <span class="q-time is-warn">18.20ms</span>
              <span class="q-src">CheckoutController.php:38</span>
              <span class="q-badges">
                <span class="q-badge-n1">N+1 ×8</span>
                <span class="q-badge-hint" @click.stop="copyHint">{{ copiedHint ? 'copied' : "Try ->with('items')" }}</span>
              </span>
            </button>

            <div v-if="openQueryId === 'q1'" class="q-expand">
              <div class="q-card">
                <div class="q-card-title">TRACE</div>
                <div class="q-trace-line"><a>app/Http/Controllers/CheckoutController.php:38</a></div>
                <div class="q-trace-line">app/Services/OrderPresenter.php:22</div>
              </div>
              <div class="q-card">
                <div class="q-card-title">EXPLAIN</div>
                <div v-if="explainDone" class="q-explain-lines">
                  <div>order_items · type: ref · key: order_items_order_id_index · rows: 8</div>
                </div>
                <div v-else class="q-explain-hint">Run EXPLAIN to inspect indexes and scanned rows.</div>
                <button type="button" class="explain-btn" @click="runExplain">
                  {{ explainDone ? 'Run again' : 'Run EXPLAIN' }}
                </button>
              </div>
            </div>
          </div>

          <div class="q-row">
            <button type="button" class="q-row-btn" @click="openQueryId = openQueryId === 'q2' ? null : 'q2'">
              <span class="q-sql">
                <span class="sql-kw">select</span> * <span class="sql-kw">from</span> `coupons` <span class="sql-kw">where</span> `code` = <span class="sql-str">'SAVE20'</span> <span class="sql-kw">limit</span> <span class="sql-num">1</span>
              </span>
              <span class="q-time">1.14ms</span>
              <span class="q-src">ApplyCouponAction.php:18</span>
            </button>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'livewire'" class="tab-pane p-livewire">
        <div class="lw-toolbar">
          <strong>2 components</strong>
          <div class="lw-search-box">
            <input v-model="livewireFilter" type="text" placeholder="Filter components" aria-label="Filter components" />
          </div>
        </div>

        <div class="lw-list">
          <div
            class="lw-details"
            :class="{ 'is-open': openComponent === 'lw-summary' }"
            @mouseenter="hoveredComponent = 'lw-summary'"
            @mouseleave="hoveredComponent = null"
          >
            <button type="button" class="lw-summary" @click="openComponent = openComponent === 'lw-summary' ? null : 'lw-summary'">
              <span class="lw-num">1</span>
              <span class="lw-main">
                <span class="lw-head-line">
                  <span class="lw-action is-update">update</span>
                  <span class="lw-name">checkout.order-summary</span>
                </span>
                <span class="lw-action-summary">applyCoupon(), $set(couponCode)</span>
              </span>
              <span class="lw-meta">
                <span>1 event</span>
                <span>2 requests</span>
                <span class="tabular-nums">17:24:12</span>
              </span>
            </button>

            <div v-if="openComponent === 'lw-summary'" class="lw-expand">
              <div class="lw-card">
                <section>
                  <h4>CALLS</h4>
                  <div class="lw-line">applyCoupon("SAVE20")</div>
                </section>
                <section>
                  <h4>UPDATES</h4>
                  <div class="lw-line"><span class="strong">couponCode</span> = "SAVE20"</div>
                </section>
                <section>
                  <h4>CHANGED</h4>
                  <div class="lw-line">
                    <span class="strong">discount</span>: <span class="muted strike">0</span> <span class="muted">→</span> <span>2000</span>
                  </div>
                  <div class="lw-line">
                    <span class="strong">total</span>: <span class="muted strike">19990</span> <span class="muted">→</span> <span>17990</span>
                  </div>
                </section>
                <section>
                  <h4>DISPATCHED</h4>
                  <div class="lw-line"><span class="strong">cart-updated</span> <span class="muted">object(1)</span></div>
                </section>
              </div>

              <div class="lw-card">
                <h4>STATE · 1.4 KB</h4>
                <pre class="lw-json">{
  "couponCode": "SAVE20",
  "itemsCount": 3,
  "subtotal": 19990,
  "discount": 2000,
  "total": 17990
}</pre>
              </div>
            </div>
          </div>

          <div
            class="lw-details"
            :class="{ 'is-open': openComponent === 'lw-badge' }"
            @mouseenter="hoveredComponent = 'lw-badge'"
            @mouseleave="hoveredComponent = null"
          >
            <button type="button" class="lw-summary" @click="openComponent = openComponent === 'lw-badge' ? null : 'lw-badge'">
              <span class="lw-num">2</span>
              <span class="lw-main">
                <span class="lw-head-line">
                  <span class="lw-action is-mount">mount</span>
                  <span class="lw-name">App\Livewire\CartBadge</span>
                </span>
              </span>
              <span class="lw-meta">
                <span class="tabular-nums">17:24:08</span>
              </span>
            </button>

            <div v-if="openComponent === 'lw-badge'" class="lw-expand">
              <div class="lw-card">
                <p class="muted">Nothing changed in this request.</p>
              </div>
              <div class="lw-card">
                <h4>STATE · 312 B</h4>
                <pre class="lw-json">{ "count": 3 }</pre>
              </div>
            </div>
          </div>

          <div v-if="hoveredComponent" class="lw-hover-hint">
            DOM outline active on page for <code>{{ hoveredComponent === 'lw-summary' ? 'checkout.order-summary' : 'App\\Livewire\\CartBadge' }}</code>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'brain'" class="tab-pane p-brain">
        <div class="br-item" :class="{ 'is-open': brainOpen }">
          <button type="button" class="br-row" @click="brainOpen = !brainOpen">
            <span class="br-dot is-ok" title="Completed"></span>
            <div class="br-info">
              <span class="br-class">ProcessOrderWorkflow</span>
              <div class="br-sub">
                <span>3 tasks</span>
                <span>·</span>
                <span class="br-link">CheckoutController.php:42</span>
                <span>·</span>
                <span>wf-89c4a1</span>
              </div>
            </div>
            <div class="br-right">
              <span class="br-ms">28.4 ms</span>
              <span class="muted">17:24:09</span>
            </div>
          </button>

          <div v-if="brainOpen" class="br-split">
            <div class="br-panel">
              <div class="br-panel-head">
                <span class="br-eyebrow">PIPELINE · 3 TASKS</span>
                <span class="br-hint">Click a task to inspect</span>
              </div>
              <ol class="br-pipe-list">
                <li v-for="task in brainTasks" :key="task.id" class="br-pipe-step">
                  <button
                    type="button"
                    class="br-step-btn"
                    :class="{ 'is-selected': selectedTask.id === task.id }"
                    @click="selectedTaskId = task.id"
                  >
                    <span class="br-rail" aria-hidden="true">
                      <span class="br-rail-dot is-ok"></span>
                    </span>
                    <span class="br-step-name">{{ task.name }}</span>
                    <span class="br-step-ms">{{ task.time }}</span>
                  </button>
                </li>
              </ol>
            </div>

            <div class="br-panel">
              <div class="br-insp-head">
                <div class="br-insp-id">
                  <div class="br-insp-title">{{ selectedTask.name }}</div>
                  <div class="br-insp-meta">
                    <span class="br-dot-sm is-ok"></span>
                    <span>{{ selectedTask.status }}</span>
                    <span>·</span>
                    <span>{{ selectedTask.time }}</span>
                    <span>·</span>
                    <span class="br-link">{{ selectedTask.file.split('/').pop() }}</span>
                  </div>
                </div>
                <div class="br-insp-tabs">
                  <button
                    type="button"
                    :class="{ active: inspectorTab === 'payload' }"
                    @click="inspectorTab = 'payload'"
                  >
                    Payload
                  </button>
                  <button
                    type="button"
                    :class="{ active: inspectorTab === 'meta' }"
                    @click="inspectorTab = 'meta'"
                  >
                    Meta
                  </button>
                </div>
              </div>

              <pre class="br-json">{{ JSON.stringify(inspectorTab === 'payload' ? selectedTask.payload : selectedTask.meta, null, 2) }}</pre>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="tab-pane p-dumps">
        <section class="dump-row">
          <header class="dump-row-head">
            <span class="br-dot-sm is-warn"></span>
            <strong class="dump-label">Checkout</strong>
            <span class="dump-var">$order</span>
            <span class="dump-file">CheckoutController.php:24</span>
            <span class="dump-time">17:24:09</span>
          </header>
          <pre class="dump-pre"><span class="k">array:3</span> [
  <span class="s">"id"</span> =&gt; <span class="n">42</span>
  <span class="s">"status"</span> =&gt; <span class="s">"paid"</span>
  <span class="s">"total"</span> =&gt; <span class="n">17990</span>
]</pre>
        </section>

        <section class="dump-row">
          <header class="dump-row-head">
            <span class="br-dot-sm is-info"></span>
            <strong class="dump-label">HTTP Client</strong>
            <span class="dump-var">POST api.stripe.com/v1/charges</span>
            <span class="dump-file">ChargePaymentTask.php:31</span>
            <span class="dump-time">17:24:10</span>
          </header>
          <pre class="dump-pre"><span class="k">headers</span>: { <span class="s">"Authorization"</span>: <span class="s">"[redacted]"</span>, <span class="s">"Accept"</span>: <span class="s">"application/json"</span> }</pre>
        </section>
      </div>
    </div>

    <footer class="lens-foot">
      <span><strong>LaraDumps</strong> · Built with ♥ by Luan Freitas</span>
      <span class="lens-foot-link">laradumps.dev →</span>
    </footer>
  </div>
</template>

<style scoped>
.lens-shell {
  border-radius: 10px;
  border: 1px solid #3f3f46;
  background: #09090b;
  color: #e4e4e7;
  font-family: var(--ld-font-sans);
  font-size: 13px;
  overflow: hidden;
  text-align: left;
  box-shadow: 0 20px 50px -18px rgba(0, 0, 0, 0.55);
}

.lens-bar {
  display: flex;
  align-items: stretch;
  height: 36px;
  background: #09090b;
  border-bottom: 1px solid #27272a;
  overflow: hidden;
}
.lens-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 11px;
  border-right: 1px solid #27272a;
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
.lens-nav::-webkit-scrollbar {
  display: none;
}
.lens-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 9px;
  border: 0;
  background: transparent;
  color: #a1a1aa;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  flex: none;
  cursor: pointer;
}
.lens-tab.is-static { cursor: default; }
.lens-tab:not(.is-static):hover {
  color: #f4f4f5;
  background: #18181b;
}
.lens-tab.is-active {
  color: #f4f4f5;
}
.lens-tab.is-active::after {
  content: "";
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 0;
  height: 2px;
  background: #f59e0b;
}
.lens-tab-icon {
  width: 14px;
  height: 14px;
  flex: none;
  opacity: 0.7;
}
.lens-tab.is-active .lens-tab-icon {
  opacity: 1;
  color: #f59e0b;
}
.lens-tab-count {
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: #71717a;
}
.lens-tab.is-active .lens-tab-count {
  color: #f59e0b;
}
.lens-tab-warn {
  padding: 1px 6px;
  border-radius: 6px;
  background: rgba(251, 191, 36, 0.12);
  box-shadow: inset 0 0 0 1px rgba(251, 191, 36, 0.28);
  color: #fbbf24;
  font-size: 10px;
  font-weight: 500;
}

.lens-meta {
  display: none;
  align-items: center;
  flex: none;
  padding: 0 10px;
  border-left: 1px solid #27272a;
  background: #09090b;
  white-space: nowrap;
  font-size: 12px;
}
@media (min-width: 720px) {
  .lens-meta { display: flex; }
}
.lens-req-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 6px;
  background: #18181b;
  font-family: var(--ld-font-mono);
  font-size: 11px;
}
.req-method { color: #38bdf8; font-weight: 600; }
.req-path { color: #f4f4f5; }
.req-count { color: #71717a; }
.lens-icon-sm { width: 12px; height: 12px; color: #71717a; }
.lens-actions {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-left: 14px;
  color: #a1a1aa;
}
.lens-actions svg { width: 13px; height: 13px; }

.lens-body {
  background: #09090b;
  min-height: 310px;
}

.muted { color: #a1a1aa; }
.mono { font-family: var(--ld-font-mono); }
.strong { color: #f4f4f5; font-weight: 600; }
.strike { text-decoration: line-through; }
.truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Home Tab */
.p-home {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.home-title-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: #f4f4f5;
  white-space: nowrap;
}
.home-title-row .mono { font-size: 12px; }
.sec-title {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: 500;
  color: #a1a1aa;
  letter-spacing: 0;
}
.sec-title b { font-family: var(--ld-font-mono); color: #f4f4f5; font-weight: 500; margin-left: 2px; }

.home-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
@media (min-width: 520px) {
  .home-metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 860px) {
  .home-metrics { grid-template-columns: repeat(6, minmax(0, 1fr)); }
}
.m-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 8px 12px;
  border: 1px solid #27272a;
  border-radius: 8px;
  background: #111114;
  color: inherit;
  text-align: left;
  font: inherit;
  cursor: pointer;
}
.m-card:hover { border-color: #3f3f46; }
.m-card.is-static { cursor: default; }
.m-card.is-static:hover { border-color: #27272a; }
.m-label {
  font-size: 11px;
  color: #a1a1aa;
}
.m-val {
  font-family: var(--ld-font-mono);
  font-size: 16px;
  line-height: 1.25;
  font-weight: 600;
  color: #f4f4f5;
}
.m-val.is-warn { color: #fbbf24; }
.m-note {
  font-family: var(--ld-font-mono);
  font-size: 10px;
  color: #71717a;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.home-charts {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}
@media (min-width: 600px) {
  .home-charts { grid-template-columns: 1fr 1fr; }
}
.chart-card {
  border: 1px solid #27272a;
  border-radius: 8px;
  padding: 10px 12px;
  background: #111114;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.chart-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  font-size: 12px;
  color: #a1a1aa;
  white-space: nowrap;
}
.chart-label {
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
}
.chart-nums {
  flex: none;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.chart-nums strong { color: #f4f4f5; margin-right: 6px; }
.chart-svg { width: 100%; height: 68px; display: block; }
.chart-foot {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #a1a1aa;
}

.issue-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid #27272a;
  border-radius: 8px;
  background: #111114;
  overflow: hidden;
}
.issue-list li + li {
  border-top: 1px solid #1f1f23;
}
.issue-btn {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 12px;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.issue-btn:hover { background: #18181b; }
.dot {
  width: 8px;
  height: 8px;
  margin-top: 5px;
  border-radius: 50%;
  flex: none;
}
.dot.is-warn { background: #fbbf24; }
.issue-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.issue-text strong { font-size: 12.5px; color: #f4f4f5; }
.issue-sql {
  display: block;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: #a1a1aa;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.issue-src {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #71717a;
  white-space: nowrap;
}
@media (max-width: 599px) {
  .issue-btn { flex-wrap: wrap; }
  .issue-src { flex-basis: 100%; padding-left: 16px; }
}

.home-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #27272a;
  font-size: 11px;
  color: #a1a1aa;
}
.foot-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #34d399;
}

/* Queries Tab */
.q-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-bottom: 1px solid #27272a;
  font-size: 12px;
}
.q-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  color: #a1a1aa;
}
.q-summary strong { color: #f4f4f5; }
.q-n1-note { display: inline-flex; align-items: center; gap: 6px; }
.n1-dot { width: 6px; height: 6px; border-radius: 50%; background: #f59e0b; }
.q-tools { display: flex; align-items: center; gap: 8px; font-family: var(--ld-font-mono); font-size: 11px; }
.conn-badge { color: #a1a1aa; }
.sort-chip { padding: 3px 8px; border-radius: 5px; background: #18181b; color: #a1a1aa; }

.q-row { border-bottom: 1px solid #27272a; }
.q-row.is-n1 { background: rgba(251, 191, 36, 0.04); }
.q-row-btn {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 12px;
  padding: 10px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.q-row-btn:hover { background: rgba(255, 255, 255, 0.02); }
.q-sql {
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  color: #e4e4e7;
  word-break: break-word;
}
.sql-kw { color: #f87171; }
.sql-str { color: #7dd3fc; }
.sql-num { color: #fbbf24; }
.q-time {
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: #a1a1aa;
  text-align: right;
}
.q-time.is-warn { color: #f59e0b; }
.q-src {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #71717a;
}
.q-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
}
.q-badge-n1 {
  padding: 1px 6px;
  border-radius: 6px;
  background: rgba(251, 191, 36, 0.12);
  box-shadow: inset 0 0 0 1px rgba(251, 191, 36, 0.28);
  color: #fbbf24;
  font-family: var(--ld-font-mono);
  font-size: 10px;
  font-weight: 500;
}
.q-badge-hint {
  padding: 1px 6px;
  border-radius: 6px;
  border: 1px solid #3f3f46;
  color: #e4e4e7;
  font-family: var(--ld-font-mono);
  font-size: 10px;
}
.q-expand {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 0 14px 12px;
}
@media (min-width: 640px) {
  .q-expand { grid-template-columns: 1fr 1fr; }
}
.q-card {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #27272a;
  background: #18181b;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
}
.q-card-title {
  font-family: var(--ld-font-sans);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: #a1a1aa;
  margin-bottom: 6px;
}
.q-trace-line a { color: #38bdf8; text-decoration: none; }
.q-explain-hint, .q-explain-lines { color: #e4e4e7; line-height: 1.5; }
.explain-btn {
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid #3f3f46;
  background: #18181b;
  color: #f4f4f5;
  font-family: var(--ld-font-sans);
  font-size: 11.5px;
  cursor: pointer;
}

/* Livewire Tab (matches LivewireTab.vue) */
.lw-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 14px;
  border-bottom: 1px solid #27272a;
  font-size: 12px;
  color: #f4f4f5;
}
.lw-search-box input {
  width: 150px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #27272a;
  background: #18181b;
  color: #f4f4f5;
  font-size: 11.5px;
  outline: none;
}
.lw-details { border-bottom: 1px solid #27272a; }
.lw-details.is-open { background: rgba(245, 158, 11, 0.04); }
.lw-summary {
  width: 100%;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr) auto;
  gap: 8px 10px;
  align-items: start;
  padding: 10px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.lw-summary:hover { background: rgba(245, 158, 11, 0.06); }
.lw-num { font-family: var(--ld-font-mono); font-size: 11.5px; color: #71717a; padding-top: 2px; }
.lw-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.lw-head-line { display: flex; align-items: center; gap: 8px; min-width: 0; }
.lw-action {
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  flex: none;
}
.lw-action.is-update { background: rgba(56, 189, 248, 0.16); color: #38bdf8; }
.lw-action.is-mount { background: rgba(52, 211, 153, 0.16); color: #34d399; }
.lw-name {
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  color: #f4f4f5;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lw-action-summary { font-family: var(--ld-font-mono); font-size: 11.5px; color: #a1a1aa; }
.lw-meta {
  display: flex;
  gap: 10px;
  font-size: 11.5px;
  color: #a1a1aa;
  white-space: nowrap;
}
.lw-expand {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 0 14px 14px 44px;
}
@media (min-width: 640px) {
  .lw-expand { grid-template-columns: 1fr 1fr; }
}
.lw-card {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #27272a;
  background: #18181b;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.lw-card h4 {
  margin: 0 0 3px;
  font-family: var(--ld-font-sans);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: #a1a1aa;
}
.lw-line { color: #e4e4e7; line-height: 1.55; }
.lw-json { margin: 0; font-family: var(--ld-font-mono); font-size: 11.5px; line-height: 1.5; color: #86efac; }
.lw-hover-hint {
  padding: 7px 14px;
  font-size: 11.5px;
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.08);
}

/* Brain Tab (matches BrainView.vue) */
.br-item.is-open { box-shadow: inset 2px 0 0 #f59e0b; }
.br-row {
  width: 100%;
  display: grid;
  grid-template-columns: 8px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.br-row:hover { background: rgba(255, 255, 255, 0.02); }
.br-dot { width: 8px; height: 8px; border-radius: 50%; }
.br-dot.is-ok, .br-rail-dot.is-ok, .br-dot-sm.is-ok { background: #34d399; }
.br-dot-sm.is-warn { background: #f59e0b; }
.br-dot-sm.is-info { background: #38bdf8; }
.br-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.br-class { font-family: var(--ld-font-mono); font-weight: 600; font-size: 13px; color: #f4f4f5; }
.br-sub {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #71717a;
}
.br-link { color: #38bdf8; }
.br-right {
  display: flex;
  gap: 10px;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
}
.br-ms { color: #f4f4f5; font-weight: 500; }

.br-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 2px 14px 14px;
}
@media (min-width: 640px) {
  .br-split { grid-template-columns: 1fr 1.15fr; }
}
.br-panel {
  border-radius: 8px;
  border: 1px solid #27272a;
  background: #18181b;
  padding: 10px 12px;
  min-width: 0;
}
.br-panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.br-eyebrow {
  font-family: var(--ld-font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #71717a;
}
.br-hint { font-size: 10.5px; color: #71717a; }

.br-pipe-list { list-style: none; margin: 0; padding: 0; }
.br-pipe-step { position: relative; }
.br-step-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.br-step-btn:hover { background: rgba(255, 255, 255, 0.04); }
.br-step-btn.is-selected { background: rgba(255, 255, 255, 0.09); }
.br-rail {
  position: relative;
  display: flex;
  justify-content: center;
  align-self: stretch;
  width: 12px;
  flex: none;
}
.br-rail::before {
  content: "";
  position: absolute;
  top: -6px;
  bottom: -6px;
  width: 1px;
  background: #3f3f46;
}
.br-pipe-step:first-child .br-rail::before { top: 50%; }
.br-pipe-step:last-child .br-rail::before { bottom: 50%; }
.br-rail-dot {
  width: 8px;
  height: 8px;
  margin: auto 0;
  border-radius: 50%;
  position: relative;
  z-index: 1;
}
.br-step-name {
  font-family: var(--ld-font-mono);
  font-size: 12px;
  font-weight: 500;
  color: #f4f4f5;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.br-step-ms { margin-left: auto; font-family: var(--ld-font-mono); font-size: 11px; color: #a1a1aa; flex: none; }

.br-insp-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 10px;
}
.br-insp-id { min-width: 0; }
.br-insp-title { font-family: var(--ld-font-mono); font-size: 12.5px; font-weight: 600; color: #f4f4f5; }
.br-insp-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin-top: 2px;
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  color: #a1a1aa;
}
.br-dot-sm { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.br-insp-tabs { display: flex; gap: 4px; flex: none; }
.br-insp-tabs button {
  padding: 2px 8px;
  border-radius: 5px;
  border: 1px solid #27272a;
  background: transparent;
  color: #a1a1aa;
  font-size: 11px;
  cursor: pointer;
}
.br-insp-tabs button.active {
  border-color: #3f3f46;
  background: #27272a;
  color: #f4f4f5;
}
.br-json {
  margin: 0;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  line-height: 1.55;
  color: #86efac;
  overflow-x: auto;
}

/* Dumps Tab */
.dump-row {
  padding: 12px 14px;
  border-bottom: 1px solid #27272a;
}
.dump-row-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 12px;
}
.dump-label { color: #f4f4f5; font-weight: 600; }
.dump-var { font-family: var(--ld-font-mono); color: #e4e4e7; }
.dump-file { font-family: var(--ld-font-mono); color: #71717a; }
.dump-time { margin-left: auto; font-family: var(--ld-font-mono); color: #71717a; }
.dump-pre {
  margin: 0;
  font-family: var(--ld-font-mono);
  font-size: 12px;
  line-height: 1.55;
  color: #e4e4e7;
}
.k { color: #71717a; }
.s { color: #86efac; }
.n { color: #7dd3fc; }

.lens-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-top: 1px solid #27272a;
  background: #09090b;
  font-size: 11px;
  color: #a1a1aa;
}
.lens-foot strong { color: #f4f4f5; font-weight: 500; }
.lens-foot-link { color: #f59e0b; }
</style>
