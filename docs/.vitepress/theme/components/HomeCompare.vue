<script setup>
const rows = [
  ['Price', 'Often a paid license', 'Free and open source'],
  ['App keeps running', 'Stops execution with dd()', 'Never interrupts responses'],
  ['In-browser request panel', 'Separate toolbar or none', 'Built-in Browser Lens'],
  ['Dumps, queries, logs, jobs, mail', 'Split across tools', 'Desktop App + Lens'],
  ['Livewire & Volt inspector', 'Basic or external', 'Live component tree & outline'],
  ['Brain Workflows & Actions', 'Not supported', 'Built-in trace & status'],
  ['Profiler with flame graph', 'Usually a separate service', 'Built in (xhprof)'],
  ['Xdebug step debugging', 'Configured per IDE', 'Built right inside the app'],
  ['MCP server for AI agents', 'Rare', 'HTTP + stdio built in'],
  ['Works offline', 'Varies', '100% local on your machine'],
]
</script>

<template>
  <div class="compare" role="table" aria-label="LaraDumps compared with other debug tools">
    <div class="row head" role="row">
      <span role="columnheader"></span>
      <span role="columnheader">Others</span>
      <span role="columnheader" class="ld">LaraDumps</span>
    </div>
    <div v-for="[feature, others, laradumps] in rows" :key="feature" class="row" role="row">
      <span role="rowheader" class="feature">{{ feature }}</span>
      <span role="cell" class="others">{{ others }}</span>
      <span role="cell" class="ld">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
        {{ laradumps }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.compare {
  margin-top: 20px;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  overflow: hidden;
  font-size: 14px;
  background: var(--ld-bg-elevated);
}
.row {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  border-top: 1px solid var(--ld-line);
}
.row:first-child { border-top: 0; }
.row > span {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.head > span {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ld-text-3);
}
.feature {
  color: var(--ld-text-1);
  font-weight: 500;
}
.others {
  color: var(--ld-text-2);
}
.ld {
  background: var(--ld-brand-soft);
  color: var(--ld-text-1);
  font-weight: 600;
}
.ld svg {
  flex: none;
  color: var(--ld-brand-text);
}
.head .ld {
  color: var(--ld-brand-text);
}
@media (max-width: 639px) {
  .row { grid-template-columns: 1fr 1fr; }
  .feature { grid-column: 1 / -1; padding-bottom: 0 !important; }
  .head > span:first-child { display: none; }
}
</style>
