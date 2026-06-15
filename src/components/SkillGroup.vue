<script setup lang="ts">
import type { SkillGroup } from '../types/resume'

defineProps<{ group: SkillGroup }>()
</script>

<template>
  <div
    class="h-full rounded-lg border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 dark:border-slate-800 dark:bg-slate-900/40"
  >
    <h3 class="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
      {{ group.category }}
    </h3>
    <div class="flex flex-wrap gap-2">
      <span v-for="item in group.items" :key="item" class="tag">{{ item }}</span>
    </div>
  </div>
</template>
