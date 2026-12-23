<script setup>
import { withBase } from 'vitepress'

const columns = [
  {
    heading: 'Documentation',
    links: [
      { label: 'Introduction', href: '/get-started/introduction' },
      { label: 'Installation', href: '/get-started/installation' },
      { label: 'Quick Start', href: '/get-started/quick-start' },
      { label: 'The Desktop App', href: '/get-started/the-app' },
      { label: 'Configuration', href: '/get-started/configuration' },
    ],
  },
  {
    heading: 'Debugging',
    links: [
      { label: 'PHP Helpers', href: '/debug/php' },
      { label: 'Laravel & Blade', href: '/debug/laravel' },
      { label: 'LaraDumps Lens', href: '/debug/lens' },
      { label: 'Livewire & Volt', href: '/debug/livewire' },
      { label: 'Profiler & Xdebug', href: '/debug/profiler' },
    ],
  },
  {
    heading: 'Project',
    links: [
      { label: 'Compare tools', href: '/compare' },
      { label: 'MCP Server', href: '/debug/mcp-server' },
      { label: 'JS & Go SDKs', href: '/debug/js-and-go' },
      { label: "What's New in v5", href: '/news-coverage/whats-new' },
      { label: 'Upgrade Guide', href: '/news-coverage/upgrade-guide' },
      { label: 'Cheat Sheet', href: '/debug/reference-sheet' },
    ],
  },
]
</script>

<template>
  <footer class="ld-footer is-ruled">
    <div class="footer-grid">
      <div class="footer-brand">
        <a :href="withBase('/')" class="brand-lockup">
          <img :src="withBase('/icon.svg')" alt="" width="24" height="24" />
          <span>LaraDumps</span>
        </a>
        <p>
          Desktop debugger and in-browser Lens panel for PHP and Laravel. Built in the open under the MIT License.
        </p>
        <div class="footer-social">
          <a href="https://github.com/laradumps/laradumps" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span aria-hidden="true">·</span>
          <a :href="withBase('/news-coverage/release-notes')">Release notes</a>
          <span aria-hidden="true">·</span>
          <a :href="withBase('/privacy')">Privacy</a>
        </div>
      </div>

      <div v-for="col in columns" :key="col.heading" class="footer-col">
        <h3>{{ col.heading }}</h3>
        <ul>
          <li v-for="item in col.links" :key="item.href">
            <a :href="withBase(item.href)">{{ item.label }}</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-base">
      <span>Released under the MIT License.</span>
      <span>© LaraDumps</span>
    </div>
  </footer>
</template>

<style scoped>
.ld-footer {
  position: relative;
  border-top: 1px solid var(--ld-line);
  padding: 56px 20px 36px;
}
@media (min-width: 768px) {
  .ld-footer {
    padding-inline: 48px;
  }
}
@media (min-width: 1240px) {
  .ld-footer::before,
  .ld-footer::after {
    content: "+";
    position: absolute;
    top: -0.72em;
    font-family: var(--ld-font-mono);
    font-size: 15px;
    line-height: 1;
    color: var(--ld-line-strong);
  }
  .ld-footer::before { left: -0.33em; }
  .ld-footer::after { right: -0.33em; }
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
}
@media (min-width: 640px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 960px) {
  .footer-grid {
    grid-template-columns: 1.4fr repeat(3, 1fr);
    gap: 40px;
  }
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--ld-font-display);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ld-text-1);
  text-decoration: none;
}
.footer-brand p {
  margin: 12px 0 0;
  max-width: 30ch;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--ld-text-2);
}
.footer-social {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ld-text-3);
}
.footer-social a {
  color: var(--ld-text-2);
  text-decoration: none;
}
.footer-social a:hover {
  color: var(--ld-brand-text);
}

.footer-col h3 {
  margin: 0 0 12px;
  font-family: var(--ld-font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ld-text-3);
}
.footer-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}
.footer-col a {
  font-size: 13.5px;
  color: var(--ld-text-2);
  text-decoration: none;
  transition: color 0.14s ease;
}
.footer-col a:hover {
  color: var(--ld-text-1);
}

.footer-base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 44px;
  padding-top: 20px;
  border-top: 1px solid var(--ld-line);
  font-family: var(--ld-font-mono);
  font-size: 12px;
  color: var(--ld-text-3);
}
</style>
