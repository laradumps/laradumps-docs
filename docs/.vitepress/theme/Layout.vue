<script setup>
import DefaultTheme from 'vitepress/theme'
import BetaBanner from './components/BetaBanner.vue'
import DumpPreview from './components/DumpPreview.vue'
</script>

<template>
    <DefaultTheme.Layout>
        <template #layout-top>
            <BetaBanner
                storage-key="ld-v5-beta-banner-v4-survey"
                text="LaraDumps v5 is in public beta, with the new Browser Lens."
                link-text="Try the beta"
                href="https://v5.laradumps.dev/get-started/installation"
                survey-text="7 quick questions"
                survey-href="https://docs.google.com/forms/d/e/1FAIpQLSdsPr64dzTiChXlPTNmsGX7Gi0t-KgrjFRCsE7VvjvXWepTSA/viewform"
            />
        </template>
        <template #home-hero-image>
            <DumpPreview />
        </template>
    </DefaultTheme.Layout>
</template>
