import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'
import FloatingVue from 'floating-vue'
import AppPreview from './components/AppPreview.vue'
import BetaBanner from './components/BetaBanner.vue'
import Contributors from './components/Contributors.vue'
import DumpPreview from './components/DumpPreview.vue'
import HomeLanding from './components/HomeLanding.vue'
import LensShowcase from './components/LensShowcase.vue'
import RuntimeOutput from './components/RuntimeOutput.vue'
import 'floating-vue/dist/style.css'
import './custom.pcss'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () =>
        h(BetaBanner, {
          storageKey: 'ld-v5-beta-banner-survey',
          text: 'You are reading the LaraDumps v5 docs. v5 is in public beta.',
          linkText: 'v4 docs',
          href: 'https://laradumps.dev',
          surveyText: '7 quick questions',
          surveyHref: 'https://docs.google.com/forms/d/e/1FAIpQLSdsPr64dzTiChXlPTNmsGX7Gi0t-KgrjFRCsE7VvjvXWepTSA/viewform',
        }),
    }),
  enhanceApp({ app }) {
    enhanceAppWithTabs(app)
    app.use(FloatingVue, {
      themes: {
        dropdown: {
          computeTransformOrigin: true,
        },
      },
    })
    app.component('AppPreview', AppPreview)
    app.component('Contributors', Contributors)
    app.component('DumpPreview', DumpPreview)
    app.component('HomeLanding', HomeLanding)
    app.component('LensShowcase', LensShowcase)
    app.component('RuntimeOutput', RuntimeOutput)
  },
}
