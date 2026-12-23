<script setup>
const metrics = [
  {
    before: '45 s',
    after: '3.5 s',
    label: '10,000 dumps until last on screen',
    ratio: 8,
    detail: '12× faster burst rendering',
  },
  {
    before: '54 s',
    after: '5.6 s',
    label: 'CPU time to process the burst',
    ratio: 10,
    detail: 'A tenth of the CPU',
  },
  {
    before: '225 MB',
    after: '123 MB',
    label: 'macOS .dmg, universal then, Apple Silicon only now',
    ratio: 55,
    detail: '45% smaller download',
  },
]

const rows = [
  ['10,000 dumps until the last is on screen', '44.7–45.8 s', '3.55 s'],
  ['CPU time for the 10,000', '54–55 s', '5.6 s'],
  ['First dump on screen after launch', '0.86–1.95 s', '0.69 s'],
  ['Memory after the burst', '501–505 MB', '395 MB'],
  ['Memory at rest', '181–184 MB', '179 MB'],
  ['macOS download (.dmg)', '225 MB (universal)', '123 MB (Apple Silicon)'],
]
</script>

<template>
  <section class="ld-section is-ruled ld-reveal">
    <header class="ld-head">
      <p class="ld-eyebrow">v4 vs v5 · Performance</p>
      <h2 class="ld-h2">Ten thousand dumps, under four seconds</h2>
      <p class="ld-sub">
        Same machine, same 10,000 dumps sent 8 at a time. Version 5 shows the last one 12× sooner and uses a tenth of the CPU.
      </p>
    </header>

    <div class="bench-grid">
      <div v-for="m in metrics" :key="m.label" class="bench-card">
        <div class="bench-nums">
          <span class="bench-old">{{ m.before }}</span>
          <span class="bench-arrow" aria-hidden="true">→</span>
          <span class="bench-new">{{ m.after }}</span>
        </div>
        <p class="bench-label">{{ m.label }}</p>
        <div class="bench-bars" aria-hidden="true">
          <div class="bar-track">
            <div class="bar-v4"><span>v4.20</span></div>
          </div>
          <div class="bar-track">
            <div class="bar-v5" :style="{ width: `${m.ratio}%` }"></div>
            <span class="bar-tag">v5</span>
          </div>
        </div>
        <span class="bench-detail">{{ m.detail }}</span>
      </div>
    </div>

    <details class="bench-details">
      <summary>
        <span>Full v4.20 vs v5 benchmark breakdown</span>
        <span class="summary-meta">Apple M3 Pro · 10,000 dumps, 8 at a time</span>
      </summary>
      <div class="bench-table-wrap">
        <table class="bench-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>LaraDumps 4.20</th>
              <th>LaraDumps 5</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="[metric, v4, v5] in rows" :key="metric">
              <td>{{ metric }}</td>
              <td class="num-col old">{{ v4 }}</td>
              <td class="num-col new">{{ v5 }}</td>
            </tr>
          </tbody>
        </table>
        <p class="bench-note">
          MacBook Pro with Apple M3 Pro, November 2026. Each dump is one request with a small array; the app keeps its default 300 dumps on screen. LaraDumps 5 is the median of 3 runs of the 30 November build, 4.20 the range of 2. Download sizes are from the 4.20.0 and 5.0.0-beta.25 releases.
        </p>
      </div>
    </details>
  </section>
</template>

<style scoped>
.bench-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1px;
  border: 1px solid var(--ld-line);
  border-radius: 12px;
  overflow: hidden;
  background: var(--ld-line);
}
@media (min-width: 900px) {
  .bench-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.bench-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 28px;
  background: var(--ld-bg);
}
.bench-nums {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
  font-family: var(--ld-font-display);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.04em;
  line-height: 1;
}
.bench-old {
  font-size: 20px;
  font-weight: 500;
  color: var(--ld-text-3);
  text-decoration: line-through;
  text-decoration-color: var(--ld-line-strong);
}
.bench-arrow {
  font-size: 18px;
  color: var(--ld-text-3);
}
.bench-new {
  font-size: clamp(36px, 4vw, 48px);
  font-weight: 600;
  color: var(--ld-text-1);
}
.bench-label {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.5;
  color: var(--ld-text-2);
}

.bench-bars {
  display: grid;
  gap: 6px;
  margin-top: 6px;
}
.bar-track {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 20px;
  border-radius: 4px;
  background: var(--ld-bg-code);
  padding: 2px;
}
.bar-v4 {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  height: 100%;
  padding-right: 8px;
  border-radius: 3px;
  background: var(--ld-line);
  font-family: var(--ld-font-mono);
  font-size: 10px;
  color: var(--ld-text-3);
}
.bar-v5 {
  min-width: 10px;
  height: 100%;
  border-radius: 3px;
  background: var(--ld-brand);
}
.bar-tag {
  font-family: var(--ld-font-mono);
  font-size: 10px;
  font-weight: 600;
  color: var(--ld-brand-text);
}

.bench-detail {
  margin-top: auto;
  padding-top: 6px;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-3);
}

.bench-details {
  margin-top: 20px;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  background: var(--ld-bg-alt);
  overflow: hidden;
}
.bench-details summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 14px 18px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ld-text-1);
  cursor: pointer;
  list-style: none;
}
.bench-details summary::-webkit-details-marker {
  display: none;
}
.bench-details summary::before {
  content: "+";
  margin-right: 8px;
  font-family: var(--ld-font-mono);
  color: var(--ld-brand-text);
}
.bench-details[open] summary::before {
  content: "−";
}
.summary-meta {
  margin-left: auto;
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-3);
}
.bench-table-wrap {
  padding: 0 18px 18px;
  border-top: 1px solid var(--ld-line);
  background: var(--ld-bg);
}
.bench-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
}
.bench-table th,
.bench-table td {
  padding: 11px 12px 11px 0;
  border-bottom: 1px solid var(--ld-line);
  text-align: left;
}
.bench-table th {
  font-family: var(--ld-font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ld-text-3);
}
.bench-table td {
  color: var(--ld-text-2);
}
.num-col {
  font-family: var(--ld-font-mono);
  font-variant-numeric: tabular-nums;
}
.num-col.new {
  color: var(--ld-text-1);
  font-weight: 600;
}
.bench-note {
  margin: 14px 0 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--ld-text-3);
}
</style>
