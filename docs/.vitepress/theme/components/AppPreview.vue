<script setup>
import { ref } from 'vue'
import { useData, withBase } from 'vitepress'
import boxes from '../app-preview.json'

const SPOTS = [
  { box: 'shop', shot: 'home', label: 'Show the Acme Shop project' },
  { box: 'billing', shot: 'billing', label: 'Show the Billing Api project' },
  { box: 'warehouse', shot: 'warehouse', label: 'Show the Warehouse project' },
  { box: 'home', shot: 'home', label: 'Show the Home tab' },
  { box: 'queries', shot: 'queries', label: 'Show the Queries tab' },
  { box: 'brain', shot: 'brain', label: 'Show the Brain tab' },
  { box: 'logs', shot: 'logs', label: 'Show the Logs tab' },
  { box: 'green', shot: 'green', label: 'Show only the green dumps' },
].map((spot) => {
  const [left, top, width, height] = boxes[spot.box].map((value) => `${value}%`)
  return { ...spot, style: { left, top, width, height } }
})
const SHOTS = ['queries', 'brain', 'logs', 'green', 'billing', 'warehouse']
const TOUR = [...SHOTS, 'home']

const { isDark } = useData()
const root = ref(null)
const loaded = ref(false)
const current = ref('home')

const open = (shot) => {
  loaded.value = true
  current.value = shot
}

const tap = () => {
  if (window.matchMedia('(hover: none)').matches) open(TOUR[(TOUR.indexOf(current.value) + 1) % TOUR.length])
}

const leaveFocus = (event) => {
  if (!root.value.contains(event.relatedTarget)) current.value = 'home'
}
</script>

<template>
  <div ref="root" class="app-shot" role="group" aria-label="Preview of the LaraDumps app" @mouseenter="loaded = true" @mouseleave="current = 'home'" @click="tap" @focusout="leaveFocus">
    <span class="traffic" aria-hidden="true"><i></i><i></i><i></i></span>
    <img v-for="theme in ['dark', 'light']" :key="theme" :class="`only-${theme}`" :src="withBase(`/demo/app-home-${theme}.webp`)" alt="The LaraDumps app with three dumps of a checkout request: an order, a table of its items and a line of text" width="2160" height="1200" />
    <template v-if="loaded">
      <img v-for="shot in SHOTS" :key="shot" :data-shot="shot" class="shot" :class="{ 'is-current': shot === current }" :src="withBase(`/demo/app-${shot}-${isDark ? 'dark' : 'light'}.webp`)" alt="" width="2160" height="1200" />
    </template>
    <button v-for="spot in SPOTS" :key="spot.box" type="button" class="spot" :style="spot.style" :aria-label="spot.label" @mouseenter="open(spot.shot)" @focus="open(spot.shot)" @click.stop="open(spot.shot)"></button>
  </div>
</template>

<style scoped>
.app-shot {
  position: relative;
  container-type: inline-size;
  border: 1px solid var(--ld-line);
  border-radius: 10px;
  overflow: hidden;
}
.app-shot img { width: 100%; height: auto; margin: 0; }
.app-shot .shot {
  position: absolute;
  inset: 0;
  visibility: hidden;
}
.app-shot .shot.is-current { visibility: visible; }
.spot {
  position: absolute;
  padding: 0;
  border: 0;
  border-radius: 0.7cqw;
  background: transparent;
  cursor: pointer;
}
.spot:focus-visible { outline: 2px solid var(--ld-brand); outline-offset: -1px; }
@media (hover: none) {
  .spot { pointer-events: none; }
}
.traffic {
  position: absolute;
  z-index: 1;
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
.only-dark,
html.dark .only-light { display: none; }
html.dark .only-dark { display: block; }
</style>
