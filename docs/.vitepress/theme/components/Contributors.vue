<script lang="ts" setup>
import { computed } from 'vue'
import { useStorage } from '@vueuse/core'

const props = withDefaults(defineProps<{
  max?: number
}>(), {
  max: 36,
})

const contributors = useStorage<any[]>('contributors', [])

const fromRepo = (repo: string) =>
  fetch(`https://api.github.com/repos/laradumps/${repo}/contributors`)
    .then((res) => res.json())
    .catch(() => [])

const getContributors = async () => {
  const users = await Promise.all([
    fromRepo('app'),
    fromRepo('laradumps'),
    fromRepo('laradumps-core'),
    fromRepo('laradumps-docs'),
    fromRepo('homebrew-app'),
  ])

  const merged = users
    .reduce((acc, data = []) => {
      if (!Array.isArray(data)) return acc
      return [...acc, ...data.filter((i) => i.login)]
    }, [])
    .reduce((acc, user) => {
      const existingUser = acc.find((u) => u.id === user.id)
      if (existingUser) {
        existingUser.contributions += user.contributions
        return acc
      }
      return [
        ...acc,
        {
          id: user.id,
          username: user.login,
          contributions: user.contributions,
          avatar_url: user.avatar_url,
        },
      ]
    }, [])

  // Keep cached list when GitHub rate-limits requests.
  if (merged.length) {
    contributors.value = merged.sort((a, b) => b.contributions - a.contributions)
  }
}

getContributors()

const visible = computed(() => contributors.value.slice(0, props.max))
const overflow = computed(() => Math.max(0, contributors.value.length - props.max))
</script>

<template>
  <div class="ld-contrib">
    <div v-if="visible.length" class="ld-contrib-grid">
      <a
        v-for="contributor of visible"
        :key="contributor.id"
        v-tooltip="contributor.username"
        :href="`https://github.com/${contributor.username}`"
        :aria-label="contributor.username"
        rel="noopener noreferrer"
        target="_blank"
        class="ld-contrib-avatar"
      >
        <img
          :src="contributor.avatar_url"
          :alt="contributor.username"
          loading="lazy"
          width="38"
          height="38"
        />
      </a>
      <a
        v-if="overflow > 0"
        href="https://github.com/laradumps/laradumps/graphs/contributors"
        target="_blank"
        rel="noopener noreferrer"
        class="ld-contrib-more"
        :aria-label="`View all ${contributors.length} contributors on GitHub`"
      >
        +{{ overflow }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.ld-contrib-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.ld-contrib-avatar {
  display: block;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid var(--ld-line);
  transition: transform 0.15s ease, border-color 0.15s ease;
}
.ld-contrib-avatar:hover {
  transform: translateY(-2px);
  border-color: var(--ld-brand);
}
.ld-contrib-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ld-contrib-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--ld-line);
  background: var(--ld-bg-elevated);
  font-family: var(--ld-font-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--ld-text-2);
  text-decoration: none;
  transition: border-color 0.15s ease, color 0.15s ease;
}
.ld-contrib-more:hover {
  border-color: var(--ld-brand);
  color: var(--ld-text-1);
}
</style>
