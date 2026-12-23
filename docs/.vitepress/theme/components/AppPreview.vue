<script setup>
import { withBase } from 'vitepress'
</script>

<template>
  <div class="app-shot">
    <span class="traffic" aria-hidden="true"><i></i><i></i><i></i></span>
    <img v-for="theme in ['dark', 'light']" :key="theme" :class="`only-${theme}`" :src="withBase(`/demo/app-home-${theme}.webp`)" alt="The LaraDumps app with three dumps of a checkout request: a line of text, a table of order items and an Order model" width="2160" height="1200" />
  </div>
</template>

<style scoped>
.app-shot {
  position: relative;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  overflow: hidden;
}
.app-shot img { width: 100%; height: auto; margin: 0; }
.traffic {
  position: absolute;
  top: 1.85cqw;
  left: 1.9cqw;
  display: flex;
  gap: 0.75cqw;
  transform: translateY(-50%);
}
.traffic i { width: 1.15cqw; height: 1.15cqw; border-radius: 50%; }
.traffic i:nth-child(1) { background: #ff5f57; }
.traffic i:nth-child(2) { background: #febc2e; }
.traffic i:nth-child(3) { background: #28c840; }
.app-shot { container-type: inline-size; }
.only-dark,
html.dark .only-light { display: none; }
html.dark .only-dark { display: block; }
</style>
