<script setup lang="ts">
import type { Project } from '../types/resume'

defineProps<{ project: Project }>()
</script>

<template>
  <a
    :href="project.url"
    target="_blank"
    rel="noopener noreferrer"
    class="group flex flex-col rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg hover:shadow-accent/5 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-accent/50"
  >
    <div class="flex items-start justify-between gap-3">
      <h3 class="text-lg font-semibold text-slate-900 dark:text-white">{{ project.name }}</h3>
      <span
        class="mt-1 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-dim dark:group-hover:text-accent-soft"
        aria-hidden="true"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      </span>
    </div>

    <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
      {{ project.description }}
    </p>

    <div class="mt-5 flex flex-wrap gap-1.5">
      <span
        v-for="tag in project.tags"
        :key="tag"
        class="rounded border border-slate-200 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400"
      >{{ tag }}</span>
    </div>

    <span
      class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-dim dark:text-accent-soft"
    >
      開啟 Demo
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  </a>
</template>
