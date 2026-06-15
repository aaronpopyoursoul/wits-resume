/** 履歷資料型別定義（單一資料來源 src/data/resume.ts 使用） */

export interface Hero {
  name: string
  nameEn: string
  /** 職稱（以 · 分隔的多重角色） */
  roles: string[]
  /** 一句話簡介 */
  tagline: string
  /** 量化亮點（顯示於 Hero 統計列） */
  highlights: { value: string; label: string }[]
}

export interface SkillGroup {
  /** 分類名稱，如「管理與方法論」 */
  category: string
  items: string[]
}

export interface Experience {
  company: string
  /** 任職起迄，如 2025/07 – 2026/03 */
  period: string
  /** 專案角色，如 PM / SA */
  roles: string[]
  /** 系統 / 專案名稱 */
  project: string
  /** 系統概述（一句） */
  summary: string
  /** 系統架構與技術關鍵字 */
  stack: string[]
  /**
   * 具體貢獻條列。以 **粗體** 標示量化數據的片段，
   * 由元件解析 `**...**` 為 <strong>。
   */
  contributions: string[]
}

export interface Project {
  name: string
  description: string
  /** 外部 demo 連結（開新分頁） */
  url: string
  /** 技術 / AI 關鍵字 */
  tags: string[]
}

export interface NavLink {
  id: string
  label: string
}

export interface ContactLink {
  label: string
  value: string
  url: string
  icon: 'email' | 'linkedin' | 'github' | 'pdf'
}

export interface ResumeData {
  hero: Hero
  skills: SkillGroup[]
  experiences: Experience[]
  projects: Project[]
  contact: ContactLink[]
  nav: NavLink[]
}
