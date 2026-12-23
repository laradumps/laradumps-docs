<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  screen: { type: String, default: 'home' },
})

const activeScreen = ref(props.screen)
watch(
  () => props.screen,
  (val) => {
    if (val) activeScreen.value = val
  }
)

const selectedBrainTask = ref('charge')

const screens = [
  { id: 'home', label: 'Home', count: 2 },
  { id: 'queries', label: 'Queries', count: 14 },
  { id: 'logs', label: 'Logs', count: 1 },
  { id: 'jobs', label: 'Jobs', count: null },
  { id: 'mail', label: 'Mail', count: null },
  { id: 'brain', label: 'Brain', count: 1 },
]
</script>

<template>
  <div class="app-shell" role="region" aria-label="LaraDumps v5 Desktop App Preview">
    <!-- Native macOS Titlebar matching real TheNavBar.vue -->
    <header class="app-titlebar">
      <div class="tb-left">
        <span class="traffic" aria-hidden="true">
          <span></span><span></span><span></span>
        </span>
        <button type="button" class="proj-picker">
          <span>Acme Shop</span>
          <svg viewBox="0 0 20 20" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 8l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <div class="tb-right">
        <span class="tb-search">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
          </svg>
          Search <kbd>⌘K</kbd>
        </span>
        <div class="tb-group">
          <span title="Pause">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          </span>
          <span title="Clear">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </div>
        <div class="tb-group">
          <span title="Always on top">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 17v5M9 10.76V6h6v4.76l2.5 3.24H6.5L9 10.76ZM8 3h8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span title="Connections">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span title="More options">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
              <circle cx="6" cy="12" r="1.4" />
              <circle cx="12" cy="12" r="1.4" />
              <circle cx="18" cy="12" r="1.4" />
            </svg>
          </span>
        </div>
      </div>
    </header>

    <!-- Horizontal Tab Strip matching real macOS native default Screens.vue -->
    <div class="app-tabs" role="tablist" aria-label="Desktop App screens">
      <button
        v-for="s in screens"
        :key="s.id"
        type="button"
        role="tab"
        :aria-selected="activeScreen === s.id"
        class="app-tab"
        :class="{ 'is-active': activeScreen === s.id }"
        @click="activeScreen = s.id"
      >
        <span>{{ s.label }}</span>
        <span v-if="s.count" class="app-tab-count">{{ s.count }}</span>
      </button>
      <span class="app-tab-add">+ Tab</span>
    </div>

    <!-- Active Screen Content -->
    <div class="app-content">
      <!-- HOME DUMPS -->
      <template v-if="activeScreen === 'home'">
        <div class="app-dump-row">
          <div class="dump-header">
            <span class="dump-dot"></span>
            <span class="dump-file">CheckoutController.php:24</span>
            <span class="dump-dot is-amber"></span>
            <span class="dump-tag">$order</span>
            <span class="dump-time">17:24:09</span>
          </div>
          <pre class="card-pre"><span class="k">array:3</span> [
  <span class="s">"id"</span> =&gt; <span class="n">42</span>
  <span class="s">"customer"</span> =&gt; <span class="s">"Ada Lovelace"</span>
  <span class="s">"total"</span> =&gt; <span class="n">17990</span>
]</pre>
        </div>

        <div class="app-dump-row">
          <div class="dump-header">
            <span class="dump-dot"></span>
            <span class="dump-file">ApplyCouponAction.php:31</span>
            <span class="dump-dot is-green"></span>
            <span class="dump-tag is-success">success</span>
            <span class="dump-time">17:24:11</span>
          </div>
          <pre class="card-pre"><span class="s">"Coupon SAVE20 applied"</span></pre>
        </div>
      </template>

      <!-- QUERIES -->
      <template v-else-if="activeScreen === 'queries'">
        <div class="app-dump-row">
          <div class="dump-header">
            <span class="dump-dot is-amber"></span>
            <span class="dump-file">CheckoutController.php:38</span>
            <span class="badge-n1">N+1 ×8</span>
            <span class="dump-time">18.20 ms</span>
          </div>
          <pre class="card-pre"><span class="kw">select</span> * <span class="kw">from</span> `order_items` <span class="kw">where</span> `order_items`.`order_id` = <span class="n">42</span> <span class="kw">and</span> `deleted_at` <span class="kw">is null</span></pre>
        </div>

        <div class="app-dump-row">
          <div class="dump-header">
            <span class="dump-dot"></span>
            <span class="dump-file">ApplyCouponAction.php:18</span>
            <span class="dump-time">1.14 ms</span>
          </div>
          <pre class="card-pre"><span class="kw">select</span> * <span class="kw">from</span> `coupons` <span class="kw">where</span> `code` = <span class="s">'SAVE20'</span> <span class="kw">limit</span> <span class="n">1</span></pre>
        </div>
      </template>

      <!-- BRAIN (BrainView.vue) -->
      <template v-else-if="activeScreen === 'brain'">
        <div class="app-brain-row">
          <div class="br-head">
            <span class="br-dot"></span>
            <div>
              <strong>ProcessOrderWorkflow</strong>
              <div class="muted mono">3 tasks · CheckoutController.php:42 · wf-89c4a1</div>
            </div>
            <span class="br-dur">28.4 ms</span>
          </div>
          <div class="br-split">
            <div class="br-box">
              <div class="br-cap">PIPELINE · 3 TASKS</div>
              <button
                type="button"
                class="br-task"
                :class="{ active: selectedBrainTask === 'validate' }"
                @click="selectedBrainTask = 'validate'"
              >
                <span class="br-dot"></span>ValidateInventoryTask <small>4.1 ms</small>
              </button>
              <button
                type="button"
                class="br-task"
                :class="{ active: selectedBrainTask === 'charge' }"
                @click="selectedBrainTask = 'charge'"
              >
                <span class="br-dot"></span>ChargePaymentTask <small>19.8 ms</small>
              </button>
              <button
                type="button"
                class="br-task"
                :class="{ active: selectedBrainTask === 'receipt' }"
                @click="selectedBrainTask = 'receipt'"
              >
                <span class="br-dot"></span>SendReceiptAction <small>4.5 ms</small>
              </button>
            </div>
            <div class="br-box">
              <div class="br-cap">PAYLOAD</div>
              <pre class="card-pre">{{ selectedBrainTask === 'validate' ? '{ "items": 3, "in_stock": true }' : selectedBrainTask === 'charge' ? '{ "order_id": 42, "amount": 17990, "currency": "USD" }' : '{ "to": "ada@example.com", "queued": true }' }}</pre>
            </div>
          </div>
        </div>
      </template>

      <!-- LOGS / JOBS / MAIL -->
      <template v-else>
        <div class="app-dump-row">
          <div class="dump-header">
            <span class="dump-dot"></span>
            <span class="dump-file">PaymentWebhookController.php:52</span>
            <span class="dump-tag">{{ activeScreen }}</span>
            <span class="dump-time">17:24:14</span>
          </div>
          <pre class="card-pre"><span class="s">"Processed Stripe webhook event ch_3Q..."</span></pre>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-1);
  font-family: var(--ld-font-sans);
  font-size: 13px;
  overflow: hidden;
  text-align: left;
}

.app-titlebar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 40px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
}
.tb-left {
  display: flex;
  align-items: center;
  gap: 14px;
}
.traffic { display: flex; gap: 6px; }
.traffic span { width: 10px; height: 10px; border-radius: 50%; }
.traffic span:nth-child(1) { background: #ff5f57; opacity: 0.85; }
.traffic span:nth-child(2) { background: #febc2e; opacity: 0.85; }
.traffic span:nth-child(3) { background: #28c840; opacity: 0.85; }

.proj-picker {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 0;
  background: transparent;
  padding: 2px 6px;
  border-radius: 5px;
  font-weight: 600;
  font-size: 13px;
  color: var(--ld-text-1);
}

.tb-right {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
}
.tb-search {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 8px;
  border: 1px solid var(--ld-line);
  border-radius: 6px;
  background: var(--ld-bg-code);
  color: var(--ld-text-3);
  font-size: 11.5px;
}
.tb-search kbd {
  font-family: var(--ld-font-mono);
  font-size: 10px;
  color: var(--ld-text-3);
}
.tb-group {
  display: inline-flex;
  height: 24px;
  border: 1px solid var(--ld-line);
  border-radius: 6px;
  overflow: hidden;
  color: var(--ld-text-2);
}
.tb-group span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 24px;
}
.tb-group span + span { border-left: 1px solid var(--ld-line); }

/* Tab Strip */
.app-tabs {
  display: flex;
  align-items: center;
  overflow-x: auto;
  scrollbar-width: none;
  background: var(--ld-bg-code);
  border-bottom: 1px solid var(--ld-line);
  height: 34px;
}
.app-tabs::-webkit-scrollbar { display: none; }
.app-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 18px;
  border: 0;
  border-right: 1px solid var(--ld-line);
  background: transparent;
  color: var(--ld-text-3);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.app-tab:hover { color: var(--ld-text-1); background: var(--ld-bg-hover); }
.app-tab.is-active {
  color: var(--ld-text-1);
  background: var(--ld-bg-elevated);
}
.app-tab-count {
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  color: var(--ld-text-3);
}
.app-tab.is-active .app-tab-count { color: var(--ld-text-2); }
.app-tab-add {
  padding: 0 14px;
  font-size: 12px;
  color: var(--ld-text-3);
  white-space: nowrap;
}

.app-content {
  min-height: 250px;
  display: flex;
  flex-direction: column;
}
.app-dump-row {
  padding: 13px 16px;
  border-bottom: 1px solid var(--ld-line);
}
.app-dump-row:last-child {
  border-bottom: 0;
}
.dump-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-3);
}
.dump-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ld-line-strong);
  flex: none;
}
.dump-dot.is-amber { background: var(--ld-brand); }
.dump-dot.is-green { background: #22c55e; }
.dump-file { color: var(--ld-text-2); }
.dump-tag {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--ld-bg-code);
  border: 1px solid var(--ld-line);
  color: var(--ld-text-1);
  font-size: 10.5px;
}
.dump-tag.is-success {
  background: var(--ld-tip-bg);
  border-color: color-mix(in srgb, var(--ld-tip-border) 35%, transparent);
  color: var(--ld-tip-text);
}
.dump-time { margin-left: auto; color: var(--ld-text-3); }

.badge-n1 {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--ld-brand-soft);
  color: var(--ld-brand-text);
  font-weight: 600;
  font-size: 10.5px;
}
.card-pre {
  margin: 0;
  padding-left: 15px;
  font-family: var(--ld-font-mono);
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--ld-text-1);
  white-space: pre-wrap;
}
.k { color: var(--ld-syn-comment); }
.s { color: var(--ld-syn-string); }
.n { color: var(--ld-syn-num); }
.kw { color: var(--ld-syn-keyword); }
.muted { color: var(--ld-text-3); }
.mono { font-family: var(--ld-font-mono); font-size: 11px; }

.app-brain-row { padding: 14px 16px; }
.br-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.br-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; flex: none; }
.br-dur { margin-left: auto; font-family: var(--ld-font-mono); font-size: 11.5px; color: var(--ld-text-2); }
.br-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}
@media (min-width: 640px) {
  .br-split { grid-template-columns: 1fr 1fr; }
}
.br-box {
  padding: 9px;
  border-radius: 6px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-code);
}
.br-cap {
  font-family: var(--ld-font-mono);
  font-size: 10px;
  color: var(--ld-text-3);
  margin-bottom: 6px;
}
.br-task {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 7px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ld-text-1);
  font-family: var(--ld-font-mono);
  font-size: 11px;
  cursor: pointer;
}
.br-task.active { background: var(--ld-bg-hover); }
.br-task small { margin-left: auto; color: var(--ld-text-3); }
</style>
