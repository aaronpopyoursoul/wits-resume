# 許銘洋 Aaron Yang — 單頁式技術履歷

以 **Vue 3 (Composition API) + TypeScript + Tailwind CSS + Vite** 建置的單頁式個人履歷網站。深色為預設、支援 Light / Dark 切換、平滑錨點捲動與完整 RWD。

## 開發

```bash
npm install      # 安裝依賴
npm run dev      # 啟動開發伺服器（http://localhost:5173）
npm run build    # 型別檢查 + 產出 dist/
npm run preview  # 預覽 build 結果
npm run typecheck
```

## 結構

```
src/
├── App.vue                  # 組合導覽列與各區塊
├── main.ts
├── style.css                # Tailwind 指令 + 平滑滾動 + 共用樣式
├── types/resume.ts          # 履歷資料型別
├── data/resume.ts           # 履歷內容（單一資料來源；改內容只需改此檔）
├── composables/
│   ├── useTheme.ts          # 暗色切換（localStorage 持久化）
│   └── useActiveSection.ts  # IntersectionObserver 高亮目前區塊
└── components/
    ├── NavBar.vue           # sticky 導覽（錨點 + active 高亮 + 主題鈕 + 行動版漢堡）
    ├── HeroSection.vue      # #home
    ├── SkillsSection.vue / SkillGroup.vue        # #skills
    ├── ExperienceTimeline.vue / ExperienceCard.vue # #experience（時間軸）
    ├── CertificationsSection.vue                 # #certifications
    └── SiteFooter.vue
```

## 修改內容

所有文案集中於 [`src/data/resume.ts`](src/data/resume.ts)，元件僅負責呈現。
專案經歷的 `contributions` 中以 `**...**` 包住的片段會渲染為粗體（用於量化數據）。

## 設計

- 色彩：深色底（slate-950 / 900）+ emerald 強調色（`accent` token，於 `tailwind.config.js` 定義）
- 平滑滾動：`html { scroll-behavior: smooth }` + section `scroll-margin-top`（避免 sticky nav 遮擋）
- 暗色預設：`index.html` inline script 於 paint 前套用 class 避免 FOUC
