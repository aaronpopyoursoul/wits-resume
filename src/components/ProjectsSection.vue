<script setup lang="ts">
import { resume } from '../data/resume'
import ProjectCard from './ProjectCard.vue'
</script>

<template>
  <section id="projects" class="border-t border-slate-200 dark:border-slate-800/60">
    <div class="mx-auto max-w-content px-4 py-20 sm:px-6">
      <p v-reveal class="eyebrow mb-3">AI Projects</p>
      <h2 v-reveal class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        AI 應用實作
      </h2>
      <p v-reveal class="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        將 LLM、Agentic Workflow 與 Prompt Engineering 投入實際開發，並以下方可互動的 live demo 佐證。
      </p>

      <div class="mt-10 grid gap-4 sm:grid-cols-2">
        <div
          v-for="(project, i) in resume.projects"
          :key="project.url"
          v-reveal="{ delay: i * 90 }"
        >
          <ProjectCard :project="project" />
        </div>
      </div>
    </div>
  </section>
</template>
