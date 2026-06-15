<script setup lang="ts">
import { ref } from 'vue'
import { resume } from '../data/resume'
import { useActiveSection } from '../composables/useActiveSection'

defineProps<{ isDark: boolean }>()
defineEmits<{ (e: 'toggleTheme'): void }>()

const nav = resume.nav
const { activeId } = useActiveSection(nav.map((n) => n.id))

const mobileOpen = ref(false)

function closeMobile() {
  mobileOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md transition-colors dark:border-slate-800/70 dark:bg-slate-950/80"
  >
    <nav class="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6">
      <!-- 標誌 -->
      <a
        href="#home"
        class="flex items-center gap-2 font-semibold tracking-tight text-slate-900 dark:text-white"
        @click="closeMobile"
      >
        <span
          class="flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 font-mono text-sm font-bold text-accent-soft dark:bg-slate-800"
        >AY</span>
        <span class="hidden sm:inline">{{ resume.hero.name }}</span>
      </a>

      <!-- 桌機導覽 -->
      <div class="hidden items-center gap-1 md:flex">
        <a
          v-for="link in nav"
          :key="link.id"
          :href="`#${link.id}`"
          class="rounded-md px-3 py-2 text-sm font-medium transition-colors"
          :class="
            activeId === link.id
              ? 'text-accent-dim dark:text-accent-soft'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          "
        >
          {{ link.label }}
        </a>
        <button
          type="button"
          class="ml-2 flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
          :aria-label="isDark ? '切換為淺色模式' : '切換為深色模式'"
          @click="$emit('toggleTheme')"
        >
          <!-- 太陽 / 月亮 -->
          <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
      </div>

      <!-- 行動版控制 -->
      <div class="flex items-center gap-1 md:hidden">
        <button
          type="button"
          class="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400"
          :aria-label="isDark ? '切換為淺色模式' : '切換為深色模式'"
          @click="$emit('toggleTheme')"
        >
          <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
        <button
          type="button"
          class="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
          :aria-label="mobileOpen ? '關閉選單' : '開啟選單'"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- 行動版下拉選單 -->
    <transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="border-t border-slate-200 bg-white px-4 py-2 md:hidden dark:border-slate-800 dark:bg-slate-950"
      >
        <a
          v-for="link in nav"
          :key="link.id"
          :href="`#${link.id}`"
          class="block rounded-md px-3 py-3 text-sm font-medium transition-colors"
          :class="
            activeId === link.id
              ? 'bg-slate-100 text-accent-dim dark:bg-slate-800 dark:text-accent-soft'
              : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900'
          "
          @click="closeMobile"
        >
          {{ link.label }}
        </a>
      </div>
    </transition>
  </header>
</template>
