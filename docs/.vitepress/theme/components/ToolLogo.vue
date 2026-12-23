<script setup>
import { withBase } from 'vitepress'

defineProps({ tool: { type: String, required: true } })

const files = {
  LaraDumps: '/icon.svg',
  Debugbar: '/compare/debugbar.png',
  Ray: '/compare/ray.png',
  Clockwork: '/compare/clockwork.png',
  EnvKit: '/compare/envkit.svg',
  Buggregator: '/compare/buggregator.png',
}
</script>

<template>
  <img v-if="files[tool]" class="logo" :src="withBase(files[tool])" alt="" width="18" height="18" />
  <span v-else class="logo is-letter" aria-hidden="true">{{ tool[0] }}</span>
</template>

<style scoped>
.logo { flex: none; width: 18px; height: 18px; border-radius: 4px; object-fit: contain; }
.is-letter {
  display: grid;
  place-items: center;
  background: var(--ld-bg-hover);
  box-shadow: inset 0 0 0 1px var(--ld-line-strong);
  font: 600 11px/1 var(--ld-font-sans);
  color: var(--ld-text-2);
}
</style>
