<script setup>
defineProps({
  code: { type: String, default: "ds($user->only('id', 'name'));" },
  file: { type: String, default: 'UserController.php:24' },
  type: { type: String, default: 'dump' },
  output: { type: String, default: '' },
})
</script>

<template>
  <figure class="dump-preview" role="img" aria-label="LaraDumps app showing the dump sent by ds()">
    <pre class="dp-code" aria-hidden="true"><code>{{ code }}</code></pre>
    <div class="dp-window" aria-hidden="true">
      <div class="dp-bar">
        <span></span><span></span><span></span>
        <strong>LaraDumps</strong>
      </div>
      <div class="dp-tabs">
        <b>Home <small>1</small></b>
        <span>Queries</span>
        <span>Logs</span>
        <span>Jobs</span>
      </div>
      <div class="dp-entry">
        <div class="dp-meta">
          <span>{{ file }}</span>
          <em>{{ type }}</em>
        </div>
        <pre v-if="output" class="dp-body">{{ output }}</pre>
        <slot v-else>
<pre class="dp-body"><span class="k">array:2</span> [
  <span class="s">"id"</span> =&gt; <span class="n">42</span>
  <span class="s">"name"</span> =&gt; <span class="s">"Taylor"</span>
]</pre>
        </slot>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.dump-preview {
  margin: 0 auto;
  width: 100%;
  max-width: 440px;
  text-align: left;
  font-family: var(--ld-font-mono);
  font-size: 13px;
}
.vp-doc .dump-preview {
  margin: 24px 0;
  max-width: 480px;
}
.dp-code {
  margin: 0 0 12px;
  padding: 10px 14px;
  border-radius: 8px;
  background: var(--ld-bg-code);
  border: 1px solid var(--ld-line);
  color: var(--ld-text-1);
  overflow-x: auto;
}
.dp-window {
  position: relative;
  border-radius: 10px;
  border: 1px solid #262623;
  background: #0d0d0c;
  color: #f2f2ee;
  box-shadow: 0 24px 60px -12px rgba(0, 0, 0, 0.42), inset 0 0 0 1px rgba(255, 255, 255, 0.03);
  overflow: hidden;
}
.dp-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  background: #121210;
  border-bottom: 1px solid #262623;
}
.dp-bar span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dp-bar span:nth-child(1) { background: #ef4444; opacity: 0.85; }
.dp-bar span:nth-child(2) { background: #f5b70a; opacity: 0.9; }
.dp-bar span:nth-child(3) { background: #22c55e; opacity: 0.85; }
.dp-bar strong {
  flex: 1;
  text-align: center;
  margin-right: 42px;
  font-family: var(--ld-font-display);
  font-size: 12px;
  font-weight: 600;
  color: #aeada6;
}
.dp-tabs {
  display: flex;
  gap: 16px;
  padding: 10px 14px 0;
  background: #121210;
  font-family: var(--ld-font-sans);
  font-size: 12.5px;
  color: #7a7972;
  border-bottom: 1px solid #262623;
}
.dp-tabs b {
  color: #f2f2ee;
  font-weight: 600;
  padding-bottom: 8px;
  border-bottom: 2px solid #f5b70a;
}
.dp-tabs small {
  margin-left: 4px;
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(245, 183, 10, 0.14);
  font-size: 10px;
  color: #f7c631;
}
.dp-entry {
  margin: 12px;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #262623;
  background: #171715;
}
.dp-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #7a7972;
  font-size: 11.5px;
  margin-bottom: 8px;
}
.dp-meta em {
  font-style: normal;
  text-transform: uppercase;
  font-size: 10px;
  letter-spacing: 0.05em;
  padding: 1px 8px;
  border-radius: 999px;
  background: rgba(245, 183, 10, 0.12);
  color: #f7c631;
}
.dp-body {
  margin: 0;
  padding: 0;
  background: none;
  font: inherit;
  line-height: 1.6;
  font-variant-ligatures: none;
  white-space: pre;
  color: #e5e5df;
}
.k { color: #7a7972; }
.s { color: #86efac; }
.n { color: #93c5fd; }
</style>
