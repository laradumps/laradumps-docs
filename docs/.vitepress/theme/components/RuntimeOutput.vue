<script setup>
import { withBase } from 'vitepress'

defineProps({ name: { type: String, required: true } })
</script>

<template>
    <figure class="runtime-output">
        <img class="ro-dark" :src="withBase(`/runtime/${name}-dark.png`)" alt="The LaraDumps app showing what this code sends" loading="lazy" />
        <img class="ro-light" :src="withBase(`/runtime/${name}-light.png`)" alt="The LaraDumps app showing what this code sends" loading="lazy" />
        <figcaption>In the LaraDumps app</figcaption>
    </figure>
</template>

<style>
/* not scoped: Vue drops what follows :global(), and the swap depends on VitePress's html.dark */
.runtime-output {
    margin: 16px 0 24px;
}
.runtime-output img {
    width: 100%;
    border: 1px solid var(--vp-c-divider);
    border-radius: 8px;
}
.runtime-output .ro-dark,
html.dark .runtime-output .ro-light {
    display: none;
}
html.dark .runtime-output .ro-dark {
    display: block;
}
.runtime-output figcaption {
    margin-top: 6px;
    font-size: 12px;
    color: var(--vp-c-text-3);
}
</style>
