<script setup lang="ts">
import { resume } from '../data/resume'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200 dark:border-slate-800/60">
    <div
      class="mx-auto flex max-w-content flex-col gap-2 px-4 py-10 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-slate-400"
    >
      <p class="text-xs">以 Vue 3 + TypeScript + Tailwind CSS 建置</p>
      <p class="font-mono text-xs">
        © {{ year }} {{ resume.hero.name }} ({{ resume.hero.nameEn }})
      </p>
    </div>
  </footer>
</template>
