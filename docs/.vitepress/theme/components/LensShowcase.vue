<script setup>
import { withBase } from 'vitepress'

defineProps({
  tab: { type: String, default: 'home' },
})

const alts = {
  home: 'LaraDumps Lens docked at the bottom of a checkout page, Home tab: one N+1 under Needs attention, the counts of the page and the request and query charts',
  queries: 'LaraDumps Lens docked at the bottom of a checkout page, Queries tab: an N+1 query opened with its suggestion, trace and EXPLAIN',
  timeline: 'LaraDumps Lens docked at the bottom of a checkout page, Timeline tab: SQL queries and an HTTP call on one waterfall, with server time and Web Vitals',
  livewire: 'LaraDumps Lens docked at the bottom of a checkout page, Livewire tab: a component outlined on the page, with its calls, changed properties and dispatched event',
  brain: 'LaraDumps Lens docked at the bottom of an order confirmation page, Brain tab: the PlaceOrder workflow with the time of its three tasks and the payload of the last one',
}
</script>

<template>
  <figure class="lens-shot">
    <figcaption class="shot-bar">
      <span class="shot-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="shot-url">localhost:8077/{{ tab === 'brain' ? 'orders' : 'checkout' }}</span>
    </figcaption>
    <div class="shot-view">
      <img v-for="theme in ['dark', 'light']" :key="theme" :class="`only-${theme}`" :src="withBase(`/demo/lens-${tab}-${theme}.webp`)" :alt="alts[tab]" width="2160" height="1320" loading="lazy" />
    </div>
  </figure>
</template>

<style scoped>
.lens-shot {
  margin: 0;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  overflow: hidden;
}
.shot-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 34px;
  padding: 0 12px;
  border-bottom: 1px solid var(--ld-line);
  background: var(--ld-bg-alt);
}
.shot-dots { display: inline-flex; gap: 6px; }
.shot-dots i { width: 9px; height: 9px; border-radius: 50%; background: var(--ld-line-strong); }
.shot-url {
  padding: 2px 12px;
  border-radius: 6px;
  background: var(--ld-bg-code);
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  color: var(--ld-text-2);
}
.shot-view img { width: 100%; height: auto; margin: 0; }
@media (max-width: 639px) {
  .shot-view { overflow-x: auto; }
  .shot-view img { min-width: 720px; max-width: none; }
}
.only-dark,
html.dark .only-light { display: none; }
html.dark .only-dark { display: block; }
</style>
