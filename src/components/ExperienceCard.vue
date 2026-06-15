<script setup lang="ts">
import type { Experience } from '../types/resume'

defineProps<{ exp: Experience }>()

/** 將 `**粗體**` 片段拆成段落，由模板渲染為 <strong> */
type Segment = { text: string; bold: boolean }
function parse(line: string): Segment[] {
  return line.split(/(\*\*[^*]+\*\*)/g).map((part) => {
    const m = part.match(/^\*\*([^*]+)\*\*$/)
    return m ? { text: m[1], bold: true } : { text: part, bold: false }
  })
}
</script>

<template>
  <article class="relative">
    <!-- 時間軸節點（桌機） -->
    <span
      class="absolute -left-[2.15rem] top-1.5 hidden h-3.5 w-3.5 rounded-full border-2 border-accent bg-white sm:block dark:bg-slate-950"
      aria-hidden="true"
    />

    <div
      class="rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-accent/50"
    >
      <!-- 標頭 -->
      <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 class="text-lg font-semibold text-slate-900 dark:text-white">{{ exp.project }}</h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ exp.company }}</p>
        </div>
        <div class="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          <span class="font-mono text-xs text-slate-500 dark:text-slate-400">{{ exp.period }}</span>
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="role in exp.roles"
              :key="role"
              class="rounded bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent-dim dark:text-accent-soft"
            >{{ role }}</span>
          </div>
        </div>
      </div>

      <p class="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {{ exp.summary }}
      </p>

      <!-- 貢獻條列 -->
      <ul class="mt-4 space-y-2.5">
        <li
          v-for="(line, i) in exp.contributions"
          :key="i"
          class="flex gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mt-1 h-3.5 w-3.5 shrink-0 text-accent-dim dark:text-accent-soft">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <span>
            <template v-for="(seg, j) in parse(line)" :key="j">
              <strong v-if="seg.bold" class="font-semibold text-slate-900 dark:text-white">{{ seg.text }}</strong>
              <template v-else>{{ seg.text }}</template>
            </template>
          </span>
        </li>
      </ul>

      <!-- 技術架構 -->
      <div class="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <p class="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">系統架構</p>
        <div class="flex flex-wrap gap-1.5">
          <span
            v-for="tech in exp.stack"
            :key="tech"
            class="rounded border border-slate-200 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400"
          >{{ tech }}</span>
        </div>
      </div>
    </div>
  </article>
</template>
