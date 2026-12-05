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

const navTabs = [
  { id: 'home', label: 'Home' },
  { id: 'queries', label: 'Queries', count: 14, warn: '1 N+1' },
  { id: 'livewire', label: 'Livewire', count: 2 },
  { id: 'brain', label: 'Brain', count: 1 },
  { id: 'dumps', label: 'Dumps', count: 2 },
]

const requestBars = [
  { x: 0, h: 16, c: '#70b8ff', o: 0.72 },
  { x: 16, h: 22, c: '#70b8ff', o: 0.72 },
  { x: 32, h: 14, c: '#70b8ff', o: 0.72 },
  { x: 48, h: 28, c: '#70b8ff', o: 0.72 },
  { x: 64, h: 19, c: '#70b8ff', o: 0.72 },
  { x: 80, h: 48, c: '#f5b70a', o: 0.85 },
  { x: 96, h: 24, c: '#70b8ff', o: 0.72 },
  { x: 112, h: 68, c: '#f5b70a', o: 1 },
  { x: 128, h: 20, c: '#70b8ff', o: 0.72 },
  { x: 144, h: 30, c: '#70b8ff', o: 0.72 },
]

const queryBars = [
  { x: 0, h: 10, c: '#4cc38a' },
  { x: 14, h: 14, c: '#4cc38a' },
  { x: 28, h: 9, c: '#4cc38a' },
  { x: 42, h: 12, c: '#4cc38a' },
  { x: 56, h: 28, c: '#f5b70a' },
  { x: 70, h: 11, c: '#4cc38a' },
  { x: 84, h: 64, c: '#f5b70a' },
  { x: 98, h: 16, c: '#4cc38a' },
  { x: 112, h: 13, c: '#4cc38a' },
  { x: 126, h: 18, c: '#4cc38a' },
  { x: 140, h: 11, c: '#4cc38a' },
]
</script>

<template>
  <div class="lens-shell" role="region" aria-label="LaraDumps Browser Lens Preview">
    <!-- Top splitter accent bar (LensApp.vue) -->
    <div class="lens-splitter" aria-hidden="true">
      <span class="lens-grabber"></span>
    </div>

    <!-- Lens Header Bar (LensApp.vue) -->
    <header class="lens-bar">
      <!-- Real MARK_SVG from app/src/lens/icon.ts -->
      <div class="lens-brand" title="LaraDumps Lens">
        <svg viewBox="0 0 1024 1024" width="16" height="16" aria-hidden="true" focusable="false">
          <rect x="8" y="8" width="1008" height="1008" rx="180" fill="#1d2024" />
          <path
            d="M384 341 256 512 384 683M640 341 768 512 640 683"
            fill="none"
            stroke="#f5b70a"
            stroke-width="85"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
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
          :class="{ 'is-active': activeTab === item.id, 'is-static': !allowSwitch }"
          @click="selectTab(item.id)"
        >
          <span>{{ item.label }}</span>
          <span v-if="item.count !== undefined" class="lens-tab-count" :class="{ 'is-active': activeTab === item.id }">
            {{ item.count }}
          </span>
          <span v-if="item.warn" class="lens-tab-warn">{{ item.warn }}</span>
        </button>
        <span class="lens-tab is-muted">Logs</span>
        <span class="lens-tab is-muted">Jobs <span class="lens-tab-count">1</span></span>
        <span class="lens-tab is-muted">Mail <span class="lens-tab-count">1</span></span>
      </nav>

      <div class="lens-meta">
        <span class="lens-req-pill">
          <span class="req-status">200</span>
          <span class="req-method">GET</span>
          <span class="req-path">/checkout</span>
          <span class="req-dur">42.8ms</span>
        </span>
      </div>
    </header>

    <!-- Lens Content Body -->
    <div class="lens-body">
      <!-- 1. HOME TAB (HomeTab.vue) -->
      <div v-if="activeTab === 'home'" class="tab-pane p-home">
        <div class="home-top">
          <div class="home-title-row">
            <strong>1 request on this page</strong>
            <span class="muted">42.8ms in total</span>
          </div>
          <div class="home-jumps">
            <span>Charts</span>
            <span>Needs attention <b>(2)</b></span>
            <span>Timeline</span>
          </div>
        </div>

        <div class="home-metrics">
          <button type="button" class="m-chip" @click="selectTab('queries')">
            <span class="m-label">QUERIES</span>
            <strong class="m-val is-warn">14</strong>
            <span class="m-note">· 1 N+1 · 2 slow</span>
          </button>
          <button type="button" class="m-chip" @click="selectTab('dumps')">
            <span class="m-label">DUMPS</span>
            <strong class="m-val">2</strong>
          </button>
          <button type="button" class="m-chip" @click="selectTab('livewire')">
            <span class="m-label">LIVEWIRE</span>
            <strong class="m-val">2</strong>
          </button>
          <button type="button" class="m-chip" @click="selectTab('brain')">
            <span class="m-label">BRAIN</span>
            <strong class="m-val">1</strong>
          </button>
          <span class="m-chip is-dim"><span class="m-label">LOGS</span><strong class="m-val">0</strong></span>
          <span class="m-chip"><span class="m-label">JOBS</span><strong class="m-val">1</strong></span>
        </div>

        <div class="home-charts">
          <div class="chart-card">
            <div class="chart-head">
              <span class="chart-label">REQUEST PEAK</span>
              <span class="chart-nums"><strong>Peak 42.8ms</strong> <span class="muted">Avg 19.2ms</span></span>
            </div>
            <svg viewBox="0 0 156 76" class="chart-svg" aria-hidden="true">
              <line x1="0" y1="6" x2="156" y2="6" stroke="#262623" stroke-dasharray="2 3" />
              <line x1="0" y1="46" x2="156" y2="46" stroke="#363631" stroke-dasharray="3 3" />
              <line x1="0" y1="74" x2="156" y2="74" stroke="#262623" />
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
              <span class="muted truncate">Peak: #8 GET /checkout</span>
              <span>42.8ms</span>
            </div>
          </div>

          <div class="chart-card">
            <div class="chart-head">
              <span class="chart-label">QUERY LATENCY</span>
              <span class="chart-nums"><strong>Max 18.2ms</strong> <span class="muted">p95 14.1ms</span></span>
            </div>
            <svg viewBox="0 0 156 76" class="chart-svg" aria-hidden="true">
              <line x1="0" y1="6" x2="156" y2="6" stroke="#262623" stroke-dasharray="2 3" />
              <line x1="0" y1="54" x2="156" y2="54" stroke="#363631" stroke-dasharray="3 3" />
              <line x1="0" y1="74" x2="156" y2="74" stroke="#262623" />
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
              <span class="muted truncate">Slowest: select * from `order_items` where `order_id` = ?</span>
              <span>18.2ms</span>
            </div>
          </div>
        </div>

        <div class="home-section-block">
          <div class="sub-eyebrow">NEEDS ATTENTION</div>
          <ul class="issue-list">
            <li>
              <button type="button" class="issue-btn" @click="selectTab('queries')">
                <span class="dot is-warn"></span>
                <span class="issue-text">
                  <strong>N+1 ×8 · Try -&gt;with('items')</strong>
                  <code>select * from `order_items` where `order_items`.`order_id` = ?</code>
                </span>
                <span class="issue-src">CheckoutController.php:38</span>
              </button>
            </li>
            <li>
              <button type="button" class="issue-btn" @click="selectTab('queries')">
                <span class="dot is-warn"></span>
                <span class="issue-text">
                  <strong>Slow query, 18.20ms</strong>
                  <code>select * from `orders` inner join `payments` on `payments`.`order_id` = `orders`.`id`</code>
                </span>
                <span class="issue-src">CheckoutController.php:29</span>
              </button>
            </li>
          </ul>
        </div>

        <footer class="home-foot">
          <span class="foot-dot"></span>
          <span>Lens footprint: <strong>&lt;1ms</strong></span>
          <span>·</span>
          <span>~0.6 KB HTML injected</span>
          <span>·</span>
          <span>Shadow DOM isolated</span>
        </footer>
      </div>

      <!-- 2. QUERIES TAB (QueriesTab.vue) -->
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
                <span class="q-badge-n1">N+1 ×8 SAME SHAPE</span>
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

      <!-- 3. LIVEWIRE TAB (LivewireTab.vue) -->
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

      <!-- 4. BRAIN TAB (BrainView.vue) -->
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

      <!-- 5. DUMPS TAB (LensDumps.vue) -->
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
  </div>
</template>

<style scoped>
.lens-shell {
  border-radius: 10px;
  border: 1px solid #363631;
  background: #141412;
  color: #dcdbd6;
  font-family: var(--ld-font-sans);
  font-size: 13px;
  overflow: hidden;
  text-align: left;
  box-shadow: 0 20px 50px -18px rgba(0, 0, 0, 0.55);
}

.lens-splitter {
  position: relative;
  height: 5px;
  background: #191917;
}
.lens-grabber {
  position: absolute;
  left: 50%;
  top: 0;
  width: 48px;
  height: 3px;
  margin-left: -24px;
  border-radius: 0 0 3px 3px;
  background: #f5b70a;
}

.lens-bar {
  display: flex;
  align-items: stretch;
  height: 38px;
  background: #141412;
  border-bottom: 1px solid #262623;
  overflow: hidden;
}
.lens-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 11px;
  border-right: 1px solid #262623;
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
  color: #a3a29b;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  flex: none;
  cursor: pointer;
}
.lens-tab.is-static { cursor: default; }
.lens-tab.is-muted { opacity: 0.55; cursor: default; }
.lens-tab:not(.is-static):not(.is-muted):hover {
  color: #eeeeec;
  background: #1e1e1b;
}
.lens-tab.is-active {
  color: #eeeeec;
}
.lens-tab.is-active::after {
  content: "";
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 0;
  height: 2px;
  background: #f5b70a;
}
.lens-tab-count {
  min-width: 17px;
  height: 17px;
  padding: 0 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: #282824;
  font-family: var(--ld-font-mono);
  font-size: 10px;
  color: #eeeeec;
}
.lens-tab-count.is-active {
  background: #eeeeec;
  color: #111110;
}
.lens-tab-warn {
  padding: 1px 6px;
  border-radius: 999px;
  background: #f5b70a;
  color: #111110;
  font-size: 10px;
  font-weight: 600;
}

.lens-meta {
  display: none;
  align-items: center;
  flex: none;
  padding: 0 10px;
  border-left: 1px solid #262623;
  background: #141412;
  white-space: nowrap;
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
  background: #1a1a18;
  font-family: var(--ld-font-mono);
  font-size: 11px;
}
.req-status { color: #4cc38a; font-weight: 600; }
.req-method { color: #70b8ff; font-weight: 600; }
.req-path { color: #eeeeec; }
.req-dur { color: #a3a29b; }

.lens-body {
  background: #141412;
  min-height: 310px;
}

.muted { color: #a3a29b; }
.mono { font-family: var(--ld-font-mono); }
.strong { color: #eeeeec; font-weight: 600; }
.strike { text-decoration: line-through; }
.truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Home Tab */
.p-home {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.home-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 14px;
}
.home-title-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  color: #eeeeec;
  white-space: nowrap;
}
.home-jumps {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-family: var(--ld-font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #a3a29b;
  white-space: nowrap;
}
.home-jumps b { color: #eeeeec; }

.home-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.m-chip {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 0;
  background: transparent;
  cursor: pointer;
  white-space: nowrap;
}
.m-chip:hover { background: #1e1e1b; }
.m-chip.is-dim { opacity: 0.5; cursor: default; }
.m-label {
  font-family: var(--ld-font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  color: #a3a29b;
}
.m-val {
  font-family: var(--ld-font-mono);
  font-size: 13px;
  color: #eeeeec;
}
.m-val.is-warn { color: #f5b70a; }
.m-note {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #a3a29b;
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
  border: 1px solid #262623;
  border-radius: 8px;
  padding: 10px 12px;
  background: #171715;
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
  font-family: var(--ld-font-mono);
  font-size: 10px;
  color: #a3a29b;
  white-space: nowrap;
}
.chart-label {
  letter-spacing: 0.05em;
  overflow: hidden;
  text-overflow: ellipsis;
}
.chart-nums {
  flex: none;
  font-variant-numeric: tabular-nums;
}
.chart-nums strong { color: #eeeeec; margin-right: 6px; }
.chart-svg { width: 100%; height: 68px; display: block; }
.chart-foot {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #eeeeec;
}

.sub-eyebrow {
  font-family: var(--ld-font-mono);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #a3a29b;
  margin-bottom: 6px;
}
.issue-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid #262623;
  border-radius: 6px;
  overflow: hidden;
}
.issue-list li + li {
  border-top: 1px solid #262623;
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
.issue-btn:hover { background: #1e1e1b; }
.dot {
  width: 8px;
  height: 8px;
  margin-top: 5px;
  border-radius: 50%;
  flex: none;
}
.dot.is-warn { background: #f5b70a; }
.issue-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.issue-text strong { font-size: 12.5px; color: #eeeeec; }
.issue-text code {
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: #a3a29b;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.issue-src {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #a3a29b;
  white-space: nowrap;
}

.home-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #262623;
  font-size: 11px;
  color: #a3a29b;
}
.foot-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4cc38a;
}

/* Queries Tab */
.q-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-bottom: 1px solid #262623;
  font-size: 12px;
}
.q-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  color: #a3a29b;
}
.q-summary strong { color: #eeeeec; }
.q-n1-note { display: inline-flex; align-items: center; gap: 6px; }
.n1-dot { width: 6px; height: 6px; border-radius: 50%; background: #f5b70a; }
.q-tools { display: flex; align-items: center; gap: 8px; font-family: var(--ld-font-mono); font-size: 11px; }
.conn-badge { color: #a3a29b; }
.sort-chip { padding: 3px 8px; border-radius: 5px; background: #1e1e1b; color: #a3a29b; }

.q-row { border-bottom: 1px solid #262623; }
.q-row.is-n1 { background: rgba(245, 183, 10, 0.04); }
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
  color: #dcdbd6;
  word-break: break-word;
}
.sql-kw { color: #ff8589; }
.sql-str { color: #9ecbff; }
.sql-num { color: #f2a65a; }
.q-time {
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: #a3a29b;
  text-align: right;
}
.q-time.is-warn { color: #f5b70a; }
.q-src {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #7c7b75;
}
.q-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
}
.q-badge-n1 {
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(245, 183, 10, 0.16);
  color: #f5b70a;
  font-family: var(--ld-font-mono);
  font-size: 10px;
  font-weight: 600;
}
.q-badge-hint {
  padding: 1px 6px;
  border-radius: 4px;
  border: 1px solid rgba(245, 183, 10, 0.4);
  color: #f5b70a;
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
  border: 1px solid #262623;
  background: #1a1a18;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
}
.q-card-title {
  font-family: var(--ld-font-sans);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: #a3a29b;
  margin-bottom: 6px;
}
.q-trace-line a { color: #70b8ff; text-decoration: none; }
.q-explain-hint, .q-explain-lines { color: #dcdbd6; line-height: 1.5; }
.explain-btn {
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid #363631;
  background: #242421;
  color: #eeeeec;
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
  border-bottom: 1px solid #262623;
  font-size: 12px;
  color: #eeeeec;
}
.lw-search-box input {
  width: 150px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #262623;
  background: #1a1a18;
  color: #eeeeec;
  font-size: 11.5px;
  outline: none;
}
.lw-details { border-bottom: 1px solid #262623; }
.lw-details.is-open { background: rgba(245, 183, 10, 0.04); }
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
.lw-summary:hover { background: rgba(245, 183, 10, 0.06); }
.lw-num { font-family: var(--ld-font-mono); font-size: 11.5px; color: #7c7b75; padding-top: 2px; }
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
.lw-action.is-update { background: rgba(112, 184, 255, 0.16); color: #70b8ff; }
.lw-action.is-mount { background: rgba(76, 195, 138, 0.16); color: #4cc38a; }
.lw-name {
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  color: #eeeeec;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lw-action-summary { font-family: var(--ld-font-mono); font-size: 11.5px; color: #a3a29b; }
.lw-meta {
  display: flex;
  gap: 10px;
  font-size: 11.5px;
  color: #a3a29b;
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
  border: 1px solid #262623;
  background: #1a1a18;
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
  color: #a3a29b;
}
.lw-line { color: #dcdbd6; line-height: 1.55; }
.lw-json { margin: 0; font-family: var(--ld-font-mono); font-size: 11.5px; line-height: 1.5; color: #86efac; }
.lw-hover-hint {
  padding: 7px 14px;
  font-size: 11.5px;
  color: #f5b70a;
  background: rgba(245, 183, 10, 0.08);
}

/* Brain Tab (matches BrainView.vue) */
.br-item.is-open { box-shadow: inset 2px 0 0 #f5b70a; }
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
.br-dot.is-ok, .br-rail-dot.is-ok, .br-dot-sm.is-ok { background: #4cc38a; }
.br-dot-sm.is-warn { background: #f5b70a; }
.br-dot-sm.is-info { background: #70b8ff; }
.br-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.br-class { font-family: var(--ld-font-mono); font-weight: 600; font-size: 13px; color: #eeeeec; }
.br-sub {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  color: #7c7b75;
}
.br-link { color: #70b8ff; }
.br-right {
  display: flex;
  gap: 10px;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
}
.br-ms { color: #eeeeec; font-weight: 500; }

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
  border: 1px solid #262623;
  background: #1a1a18;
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
  color: #7c7b75;
}
.br-hint { font-size: 10.5px; color: #7c7b75; }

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
  background: #363631;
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
  color: #eeeeec;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.br-step-ms { margin-left: auto; font-family: var(--ld-font-mono); font-size: 11px; color: #a3a29b; flex: none; }

.br-insp-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 10px;
}
.br-insp-id { min-width: 0; }
.br-insp-title { font-family: var(--ld-font-mono); font-size: 12.5px; font-weight: 600; color: #eeeeec; }
.br-insp-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin-top: 2px;
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  color: #a3a29b;
}
.br-dot-sm { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
.br-insp-tabs { display: flex; gap: 4px; flex: none; }
.br-insp-tabs button {
  padding: 2px 8px;
  border-radius: 5px;
  border: 1px solid #262623;
  background: transparent;
  color: #a3a29b;
  font-size: 11px;
  cursor: pointer;
}
.br-insp-tabs button.active {
  border-color: #363631;
  background: #282824;
  color: #eeeeec;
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
  border-bottom: 1px solid #262623;
}
.dump-row-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 12px;
}
.dump-label { color: #eeeeec; font-weight: 600; }
.dump-var { font-family: var(--ld-font-mono); color: #dcdbd6; }
.dump-file { font-family: var(--ld-font-mono); color: #7c7b75; }
.dump-time { margin-left: auto; font-family: var(--ld-font-mono); color: #7c7b75; }
.dump-pre {
  margin: 0;
  font-family: var(--ld-font-mono);
  font-size: 12px;
  line-height: 1.55;
  color: #dcdbd6;
}
.k { color: #7c7b75; }
.s { color: #86efac; }
.n { color: #93c5fd; }
</style>
