import { onMounted, ref } from 'vue'

const STORAGE_KEY = 'theme'

/**
 * 暗色 / 淺色主題切換。
 * - 預設深色（無 localStorage 設定時）
 * - 於 <html> 切換 .dark class，並寫回 localStorage 持久化
 * - 首次套用在 index.html 的 inline script（避免 FOUC），此處同步狀態
 */
export function useTheme() {
  const isDark = ref(true)

  function apply(dark: boolean) {
    isDark.value = dark
    document.documentElement.classList.toggle('dark', dark)
  }

  function toggle() {
    const next = !isDark.value
    apply(next)
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
    } catch {
      /* localStorage 不可用時忽略 */
    }
  }

  onMounted(() => {
    // 與 index.html inline script 已套用的 class 對齊
    isDark.value = document.documentElement.classList.contains('dark')
  })

  return { isDark, toggle }
}
