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
  --vp-layout-top-height: 34px;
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
  padding: 0 40px;
  background: var(--ld-bg-alt);
  border-bottom: 1px solid var(--ld-line);
  color: var(--ld-text-2);
  font-size: 12.5px;
  line-height: 1;
  white-space: nowrap;
}
.ld-beta-banner-tag {
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--ld-brand-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ld-brand) 30%, transparent);
  color: var(--ld-brand-text);
  font-family: var(--ld-font-mono);
  font-size: 10.5px;
  font-weight: 500;
}
.ld-beta-banner-text {
  overflow: hidden;
  text-overflow: ellipsis;
}
.ld-beta-banner-link {
  color: var(--ld-text-1);
  font-weight: 500;
  text-decoration: none;
}
.ld-beta-banner-link:hover {
  color: var(--ld-brand-text);
}
.ld-beta-banner-close {
  position: absolute;
  right: 10px;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  color: var(--ld-text-3);
  font-size: 16px;
  line-height: 22px;
}
.ld-beta-banner-close:hover {
  background: var(--ld-bg-hover);
  color: var(--ld-text-1);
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
