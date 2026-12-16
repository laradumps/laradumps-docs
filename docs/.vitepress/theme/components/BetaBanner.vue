<script setup>
const props = defineProps({
  storageKey: { type: String, required: true },
  text: { type: String, required: true },
  linkText: { type: String, required: true },
  href: { type: String, required: true },
  surveyText: { type: String, default: '' },
  surveyHref: { type: String, default: '' },
})

function dismiss() {
  try {
    localStorage.setItem(props.storageKey, 'hidden')
  } catch {}
  document.documentElement.classList.remove('has-beta-banner')
}
</script>

<template>
  <div class="ld-beta-banner" role="region" aria-label="Release notice">
    <span class="ld-beta-banner-tag">Beta</span>
    <span class="ld-beta-banner-text">{{ text }}</span>
    <a class="ld-beta-banner-link" :href="href">{{ linkText }} &rarr;</a>
    <a v-if="surveyHref" class="ld-beta-banner-link" :href="surveyHref" target="_blank" rel="noopener">{{ surveyText }} &rarr;</a>
    <button type="button" class="ld-beta-banner-close" aria-label="Dismiss" @click="dismiss">&times;</button>
  </div>
</template>

<style>
.ld-beta-banner {
  display: none;
}
html.has-beta-banner {
  --vp-layout-top-height: 40px;
}
html.has-beta-banner .ld-beta-banner {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: var(--vp-z-index-layout-top, 40);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: var(--vp-layout-top-height);
  padding: 0 44px;
  background: #111110;
  border-bottom: 1px solid #2a2a28;
  color: rgba(255, 255, 255, 0.82);
  font-size: 13px;
  line-height: 1;
  white-space: nowrap;
}
.ld-beta-banner-tag {
  padding: 3px 6px;
  border-radius: 4px;
  background: #f5b70a;
  color: #111110;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.ld-beta-banner-text {
  overflow: hidden;
  text-overflow: ellipsis;
}
.ld-beta-banner-link {
  color: #f5b70a;
  font-weight: 600;
  text-decoration: none;
}
.ld-beta-banner-link:hover {
  text-decoration: underline;
}
.ld-beta-banner-close {
  position: absolute;
  right: 12px;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 18px;
  line-height: 24px;
}
.ld-beta-banner-close:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@media (max-width: 640px) {
  html.has-beta-banner .ld-beta-banner {
    justify-content: flex-start;
    padding-left: 12px;
  }
  .ld-beta-banner-text {
    display: none;
  }
}
</style>
