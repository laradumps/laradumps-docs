import DefaultTheme from 'vitepress/theme'
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'
import FloatingVue from 'floating-vue'
import AppPreview from './components/AppPreview.vue'
import Contributors from './components/Contributors.vue'
import DumpPreview from './components/DumpPreview.vue'
import HomeCompare from './components/HomeCompare.vue'
import HomeLanding from './components/HomeLanding.vue'
import HomeOverview from './components/HomeOverview.vue'
import LensShowcase from './components/LensShowcase.vue'
import 'floating-vue/dist/style.css'
import './custom.pcss'

export default {
  extends: DefaultTheme,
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
    app.component('HomeCompare', HomeCompare)
    app.component('HomeLanding', HomeLanding)
    app.component('HomeOverview', HomeOverview)
    app.component('LensShowcase', LensShowcase)
  },
}
