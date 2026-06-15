import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 以 IntersectionObserver 追蹤目前可視的區塊，回傳其 id。
 * NavBar 用來高亮對應的錨點連結。
 *
 * @param ids 依序排列的 section id 陣列
 */
export function useActiveSection(ids: string[]) {
  const activeId = ref<string>(ids[0] ?? '')
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        // 取目前 intersecting 中最靠近頂部者
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          activeId.value = visible[0].target.id
        }
      },
      {
        // 抵銷 sticky nav 高度，讓區塊進入「nav 下方」時才算作用中
        rootMargin: '-45% 0px -50% 0px',
        threshold: 0,
      },
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer!.observe(el)
    })
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })

  return { activeId }
}
