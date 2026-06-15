<script setup lang="ts">
import { resume } from '../data/resume'
import SkillGroup from './SkillGroup.vue'
</script>

<template>
  <section id="skills" class="border-t border-slate-200 dark:border-slate-800/60">
    <div class="mx-auto max-w-content px-4 py-20 sm:px-6">
      <p v-reveal class="eyebrow mb-3">Skills</p>
      <h2 v-reveal class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        專業技能
      </h2>
      <p v-reveal class="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        橫跨專案管理、後端架構、前端工程與資料庫的全端技術組合。
      </p>

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(group, i) in resume.skills"
          :key="group.category"
          v-reveal="{ delay: (i % 3) * 80 }"
        >
          <SkillGroup :group="group" />
        </div>
      </div>
    </div>
  </section>
</template>
