<script setup lang="ts">
import { resume } from '../data/resume'
import ExperienceCard from './ExperienceCard.vue'
</script>

<template>
  <section id="experience" class="border-t border-slate-200 dark:border-slate-800/60">
    <div class="mx-auto max-w-content px-4 py-20 sm:px-6">
      <p v-reveal class="eyebrow mb-3">Experience</p>
      <h2 v-reveal class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        專案經歷
      </h2>
      <p v-reveal class="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        近至遠排序，涵蓋金融核心系統的架構規劃、團隊帶領與全端開發。
      </p>

      <!-- 時間軸：桌機左側軸線，行動版單欄 -->
      <div class="mt-12 space-y-8 sm:ml-2 sm:border-l sm:border-slate-200 sm:pl-10 sm:dark:border-slate-800">
        <ExperienceCard v-for="(exp, i) in resume.experiences" :key="i" v-reveal :exp="exp" />
      </div>
    </div>
  </section>
</template>
