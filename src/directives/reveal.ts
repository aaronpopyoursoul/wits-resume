import type { Directive } from 'vue'

/**
 * v-reveal：捲動進場淡入上移微互動。
 * 元素進入視窗時加上過場並顯示；尊重 prefers-reduced-motion（直接顯示，不套動畫）。
 *
 * 用法：<div v-reveal>...</div> 或 <div v-reveal="{ delay: 80 }">
 */
interface RevealValue {
  /** 進場延遲（毫秒），用於同組元素的輕微錯落 */
  delay?: number
}

const HIDDEN = ['opacity-0', 'translate-y-4']
const SHOWN = ['opacity-100', 'translate-y-0']
const TRANSITION = ['transition', 'duration-700', 'ease-out']

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

export const reveal: Directive<HTMLElement, RevealValue | undefined> = {
  mounted(el, binding) {
    if (reduceMotion()) {
      el.classList.add(...SHOWN)
      return
    }

    const delay = binding.value?.delay ?? 0
    el.style.transitionDelay = `${delay}ms`
    el.classList.add('will-change-transform', ...TRANSITION, ...HIDDEN)

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.remove(...HIDDEN)
            el.classList.add(...SHOWN)
            obs.unobserve(el)
            observers.delete(el)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    observers.set(el, observer)
  },
  unmounted(el) {
    observers.get(el)?.disconnect()
    observers.delete(el)
  },
}
