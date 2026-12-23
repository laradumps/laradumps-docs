import { defineConfig } from 'vitepress'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'

const title = 'LaraDumps'
const description =
  'A desktop debugger and in-browser Lens panel for PHP and Laravel. Inspect dumps, SQL queries, Livewire components, Brain workflows, logs, Xdebug, and profiles without stopping your app.'
const url = 'https://laradumps.dev'
const ogImage = `${url}/og-image.png`

export default defineConfig({
  title,
  description,
  lang: 'en-US',
  lastUpdated: false,
  cleanUrls: true,
  ignoreDeadLinks: false,
  appearance: 'dark',

  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    config(md) {
      md.use(tabsMarkdownPlugin)
    },
  },

  head: [
    [
      'script',
      {},
      "try{if(localStorage.getItem('ld-v5-beta-banner-survey')!=='hidden')document.documentElement.classList.add('has-beta-banner')}catch(e){document.documentElement.classList.add('has-beta-banner')}",
    ],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/web_icon.png' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Geist:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap',
      },
    ],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: title }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:image', content: ogImage }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: ogImage }],
  ],

  themeConfig: {
    logo: '/icon.svg',
    siteTitle: 'LaraDumps',

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      },
    },

    nav: [
      { text: 'Docs', link: '/get-started/introduction', activeMatch: '^/(get-started|debug)/' },
      { text: 'Compare', link: '/compare' },
      { text: 'LaraDumps Lens', link: '/debug/lens', activeMatch: '^/debug/lens' },
      { text: "What's New", link: '/news-coverage/whats-new', activeMatch: '^/news-coverage/' },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/laradumps/laradumps' },
    ],

    editLink: {
      pattern: 'https://github.com/laradumps/laradumps-docs/edit/5.x/docs/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: '© LaraDumps',
    },

    sidebar: [
      {
        text: 'Project',
        items: [
          { text: "What's New in v5", link: '/news-coverage/whats-new' },
          { text: 'Release Notes', link: '/news-coverage/release-notes' },
          { text: 'Upgrade Guide', link: '/news-coverage/upgrade-guide' },
          { text: 'Compare tools', link: '/compare' },
          { text: 'Support & Source Code', link: '/news-coverage/support-and-sourcecode' },
        ],
      },
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/get-started/introduction' },
          { text: 'Installation', link: '/get-started/installation' },
          { text: 'Quick Start', link: '/get-started/quick-start' },
          { text: 'Configuration', link: '/get-started/configuration' },
          { text: 'The Desktop App', link: '/get-started/the-app' },
          { text: 'SSH Tunneling', link: '/get-started/ssh' },
          { text: 'Updating', link: '/get-started/updating-laradumps' },
        ],
      },
      {
        text: 'Debugging',
        items: [
          { text: 'PHP Helpers', link: '/debug/php' },
          { text: 'Laravel & Blade', link: '/debug/laravel' },
          { text: 'LaraDumps Lens', link: '/debug/lens' },
          { text: 'Lens plugins', link: '/debug/lens-plugins' },
          { text: 'Livewire & Volt', link: '/debug/livewire' },
          { text: 'Inertia', link: '/debug/inertia' },
          { text: 'Brain Workflows', link: '/debug/brain' },
          { text: 'Profiler', link: '/debug/profiler' },
          { text: 'Xdebug', link: '/debug/xdebug' },
          { text: 'Pest & Testing', link: '/debug/pest' },
          { text: 'Production Check', link: '/debug/deploying-to-production' },
          { text: 'MCP Server', link: '/debug/mcp-server' },
          { text: 'JS & Go SDKs', link: '/debug/js-and-go' },
          { text: 'Cheat Sheet', link: '/debug/reference-sheet' },
        ],
      },
    ],
  },
})
