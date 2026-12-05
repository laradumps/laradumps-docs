<script setup>
import { withBase } from 'vitepress'

const groups = [
  {
    title: 'Browser Lens',
    link: '/debug/lens',
    items: ['18 request tabs', 'N+1 & EXPLAIN', 'Server-Timing waterfall', 'Baseline & Compare', 'MCP & CLI commands'],
  },
  {
    title: 'Livewire & Volt',
    link: '/debug/livewire',
    items: ['Component tree', 'Live state diff', 'Component outline', 'Dispatched events', 'No attributes needed'],
  },
  {
    title: 'Brain Workflows',
    link: '/debug/brain',
    items: ['Workflow lifecycle', 'Action status & timing', 'Lens Brain tab', 'Desktop observer'],
  },
  {
    title: 'PHP & Laravel Helpers',
    link: '/debug/php',
    items: ['ds() trees', 'Models & Builders', '@ds() in Blade', 'Benchmarks & timers', 'Named screens & windows'],
  },
  {
    title: 'Desktop App Observers',
    link: '/get-started/the-app',
    items: ['SQL Queries', 'Logs', 'Jobs & Mail', 'HTTP Client', 'Brain'],
  },
  {
    title: 'Profiler & Xdebug',
    link: '/debug/profiler',
    items: ['Flame graph', 'xhprof CPU & memory', 'Step debugging', 'Expression watch'],
  },
  {
    title: 'AI via MCP Server',
    link: '/debug/mcp-server',
    items: ['Claude Code & Cursor', 'get_dumps & logs', 'analyze_profiler', 'analyze_last_exception'],
  },
  {
    title: 'Multi-Runtime & Environments',
    link: '/debug/js-and-go',
    items: ['Core PHP', 'JavaScript SDK', 'Go SDK', 'Docker & WSL', 'SSH tunneling'],
  },
]
</script>

<template>
  <div class="overview">
    <a v-for="group in groups" :key="group.title" class="group" :href="withBase(group.link)">
      <span class="title">{{ group.title }} <span class="arrow" aria-hidden="true">→</span></span>
      <span class="chips">
        <span v-for="item in group.items" :key="item" class="chip">{{ item }}</span>
      </span>
    </a>
  </div>
</template>

<style scoped>
.overview {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-top: 20px;
}
@media (min-width: 768px) {
  .overview { grid-template-columns: repeat(2, 1fr); }
}
.group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 20px;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  background: var(--ld-bg-elevated);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}
.group:hover {
  border-color: var(--ld-brand);
  background: var(--ld-bg-hover);
}
.title {
  font-family: var(--ld-font-display);
  font-size: 15.5px;
  font-weight: 600;
  color: var(--ld-text-1);
}
.arrow {
  color: var(--ld-brand-text);
  transition: margin-left 0.18s ease;
}
.group:hover .arrow {
  margin-left: 4px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.chip {
  font-family: var(--ld-font-mono);
  font-size: 11.5px;
  line-height: 22px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--ld-line);
  color: var(--ld-text-2);
  background: var(--ld-bg);
}
</style>
