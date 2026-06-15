<script setup lang="ts">
import { resume } from '../data/resume'

const { hero } = resume
</script>

<template>
  <section id="home" class="relative overflow-hidden">
    <!-- 背景細格線 -->
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_55%)]"
      aria-hidden="true"
    />

    <div class="mx-auto max-w-content px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
      <p class="eyebrow mb-4">Project Manager · System Analyst · Full-Stack</p>

      <h1 class="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
        {{ hero.name }}
        <span class="ml-2 align-middle font-mono text-2xl font-normal text-slate-400 sm:text-3xl">
          {{ hero.nameEn }}
        </span>
      </h1>

      <div class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-slate-600 dark:text-slate-300">
        <template v-for="(role, i) in hero.roles" :key="role">
          <span class="font-medium">{{ role }}</span>
          <span v-if="i < hero.roles.length - 1" class="text-accent-dim dark:text-accent-soft">·</span>
        </template>
      </div>

      <p class="mt-8 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
        {{ hero.tagline }}
      </p>

      <!-- 量化亮點 -->
      <dl class="mt-12 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-800">
        <div
          v-for="h in hero.highlights"
          :key="h.label"
          class="bg-white px-4 py-5 dark:bg-slate-950"
        >
          <dt class="font-mono text-2xl font-bold text-slate-900 dark:text-white">{{ h.value }}</dt>
          <dd class="mt-1 text-xs text-slate-500 dark:text-slate-400">{{ h.label }}</dd>
        </div>
      </dl>

      <div class="mt-12 flex flex-wrap gap-3">
        <a
          href="#experience"
          class="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dim"
        >
          檢視專案經歷
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <a
          href="#skills"
          class="inline-flex items-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-600"
        >
          專業技能
        </a>
        <a
          href="#contact"
          class="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-accent/50 hover:text-accent-dim dark:border-slate-700 dark:text-slate-300 dark:hover:border-accent/50 dark:hover:text-accent-soft"
        >
          聯絡我
        </a>
      </div>
    </div>
  </section>
</template>
