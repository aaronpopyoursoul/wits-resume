import type { ResumeData } from '../types/resume'

/**
 * 履歷內容單一資料來源。
 * 文案維持專業、低調、數據導向；量化數據以 **粗體** 標記。
 */
export const resume: ResumeData = {
  nav: [
    { id: 'home', label: '首頁' },
    { id: 'skills', label: '專業技能' },
    { id: 'experience', label: '專案經歷' },
    { id: 'projects', label: 'AI 作品' },
    { id: 'contact', label: '聯絡' },
  ],

  hero: {
    name: '許銘洋',
    nameEn: 'Aaron Yang',
    roles: ['專案經理 PM', '系統分析 SA', '全端開發'],
    tagline:
      '金融科技領域 7 年資歷，完整歷練程式設計、系統分析到專案管理。專注將商業需求轉化為可落地的微服務架構（DDD），以 Agile/Scrum 帶領跨職能團隊穩定交付核心金融系統；近年並將 LLM 與 Agentic Workflow 導入實際開發流程。',
    highlights: [
      { value: '7 年', label: '金融科技資歷' },
      { value: '30%', label: '重工率降幅' },
      { value: '20%', label: '交付時間縮短' },
    ],
  },

  skills: [
    {
      category: '管理與方法論',
      items: [
        'Agile / Scrum',
        'Jira',
        'Azure DevOps',
        'DDD 領域驅動設計',
        '利害關係人管理',
        '資源配置與時程控管',
        '跨部門溝通協調',
      ],
    },
    {
      category: '後端與架構',
      items: [
        'C# (.NET 8 / Core / MVC)',
        'Python (FastAPI)',
        '微服務架構',
        'API Gateway',
        'Entity Framework',
        'Dapper',
      ],
    },
    {
      category: '前端技術',
      items: [
        'TypeScript / JavaScript (ES6+)',
        'Vue3',
        'Pinia',
        'Element Plus',
        'Bootstrap',
        'jQuery',
        'Tailwind CSS',
        'HTML / CSS',
      ],
    },
    {
      category: '資料庫',
      items: [
        'MS-SQL Server',
        'PostgreSQL',
        'Oracle',
        'MySQL',
        'SQL 優化',
        'Stored Procedure',
      ],
    },
    {
      category: 'DevOps / 工具',
      items: ['Git', 'Azure DevOps', 'VSCode', 'Linux', 'Windows', 'macOS'],
    },
    {
      category: 'AI 應用整合',
      items: ['Prompt Engineering', 'Agentic Workflow', 'LLM API 整合'],
    },
  ],

  experiences: [
    {
      company: '緯創軟體股份有限公司',
      period: '2025/07 – 至今',
      roles: ['PM', 'SA'],
      project: '某大型商業銀行 債權管理系統（NDA 不具名）',
      summary:
        '主導開發銀行核心債權回收與資產管理系統，自動化追蹤逾期放款並優化催收流程。',
      stack: [
        '.NET Core 8',
        'Dapper',
        'DDD 領域驅動設計',
        '微服務架構',
        'Vue3',
        'TypeScript',
      ],
      contributions: [
        '主導專案規劃與執行，負責需求拆解、時程控管與資源配置，管理 **10 人** 跨職能開發團隊。',
        '使用 Jira / Azure DevOps 進行任務追蹤與進度管理，定期輸出專案報告。',
        '規劃並主持跨部門會議（IT / 業務 / 測試），協調利害關係人，化解業務單位與技術團隊間的需求衝突。',
        '推動架構「中台共用服務模組化」，**降低需求開發重工率 30%**，並 **縮短需求單交付時間 20%**。',
        '前端以 Vue3 + TypeScript 重構，建立可維護組件庫與狀態管理；SQL 優化處理跨 **10+ tables** 結算邏輯與批次作業。',
      ],
    },
    {
      company: '緯創軟體股份有限公司',
      period: '2024/02 – 2025/07',
      roles: ['PM', 'SD'],
      project: '某大型商業銀行 信用卡貸款系統（NDA 不具名）',
      summary:
        '主導高可靠性信用卡貸款申請系統重構，以微服務架構翻新傳統徵信流程，專案提前交付。',
      stack: [
        'API Gateway',
        '微服務治理',
        'Entity Framework',
        'LINQ',
        'JCIC 聯徵整合',
        'Audit Log',
      ],
      contributions: [
        '執行利害關係人管理，在系統轉型過程中主動識別效能、架構衝突與資料一致性風險，提前提出解法。',
        '當客戶需求變更時，提出「不需大改架構的微服務抽離方案」，確保系統高負載下穩定運行且不延誤時程。',
        '透過 API Gateway 統一存取入口進行微服務治理；整合聯徵中心 (JCIC)、政府工商資料庫與內部黑名單，以異步處理優化 API 串接延遲。',
        '以 Entity Framework 搭配 LINQ 開發複雜授信規則，實作嚴謹日誌稽核 (Audit Log) 符合金融資安合規，**專案提前交付**。',
      ],
    },
    {
      company: '緯創軟體股份有限公司',
      period: '2022/12 – 2024/01',
      roles: ['SD', 'PG'],
      project: '某大型商業銀行 海外 CPS 系統（NDA 不具名）',
      summary:
        '建構海外分行個人與企業貸款及資料審查平台，支援多國語言與差異化跨國業務流程。',
      stack: ['Vue3', 'TypeScript', 'Pinia', 'i18n', '.NET Core 6', 'SQL 執行計畫優化'],
      contributions: [
        '主導前端系統架構規劃，提出組件化與共用模組策略，降低跨國開發技術債。',
        '主導 Vue3 + TypeScript 轉型，以 Pinia 統一管理跨國業務狀態（如多幣別轉換）。',
        '實作 i18n 多國語系支援；後端採 .NET Core 6，針對海外分行大量報表匯出需求優化底層 SQL 執行計畫。',
      ],
    },
    {
      company: '百拓資訊股份有限公司',
      period: '2020/03 – 2022/11',
      roles: ['PM', 'SA', '全端工程師'],
      project: '金融後台管理系統 / 報表決策支援系統',
      summary:
        '開發維護支撐核心業務的金融後勤平台（合約自動化、帳務核銷）與決策支援報表系統。',
      stack: [
        'Oracle Stored Procedure',
        '.NET Winform',
        'Power BI',
        'RDLC',
        'Excel VBA',
      ],
      contributions: [
        '跨職能全生命週期管理：歷練從底層開發 (PG) 逐步晉升至主導專案 (PM)。',
        '設計自動化流程控管 (Workflow Control)，確保合約審核符合金融合規要求。',
        '規劃數據視覺化決策指標，為高層建構管理儀表板，提升業務監控效率。',
        '以 Oracle Stored Procedure 封裝帳務結算與利息試算核心邏輯；導入 Power BI 多維度分析，結合 RDLC 與 Excel VBA 實作自動化對帳引擎。',
      ],
    },
    {
      company: '和碩聯合科技 / 映泰股份有限公司',
      period: '2020/02 – 2020/04 · 2019/08 – 2020/02',
      roles: ['系統工程師', '軟體工程師'],
      project: '資料庫與系統維運 / 企業 ERP 系統',
      summary: '科技大廠內部報表與企業級 ERP 系統的開發維運。',
      stack: ['SQL 優化', 'Python', 'JavaScript', 'Odoo ERP'],
      contributions: [
        '優化 SQL 查詢與資料索引，提升內部報表產出速度。',
        '以 Python、JavaScript 開發 Odoo 並維護企業級 ERP 系統（考勤、審核、進銷存模組）。',
        '導入自動化腳本優化 MIS 庶務流程，提升系統監控效率。',
      ],
    },
  ],

  contact: [
    {
      label: 'Email',
      value: 'vincent84951222@gmail.com',
      url: 'mailto:vincent84951222@gmail.com',
      icon: 'email' as const,
    },
    {
      label: 'LinkedIn',
      value: 'ming-yang-aaron',
      url: 'https://www.linkedin.com/in/ming-yang-aaron/',
      icon: 'linkedin' as const,
    },
    {
      label: 'GitHub',
      value: 'aaronpopyoursoul',
      url: 'https://github.com/aaronpopyoursoul',
      icon: 'github' as const,
    },
  ],

  // AI 應用實作 demo（佔位名稱與簡述，請依實際專案修改）
  projects: [
    {
      name: 'AI 智慧應用平台', // 佔位
      description:
        '整合 LLM API 與 Agentic Workflow 的互動式網頁應用，示範 AI 輔助的業務流程操作與即時回應。', // 佔位
      url: 'https://project-giapd-byvsvkqqf-aaronpopyoursouls-projects.vercel.app/',
      tags: ['Vue 3', 'LLM API', 'Agentic Workflow'],
    },
    {
      name: '金融 AI Demo', // 佔位（cathaydemo 分支）
      description:
        '面向金融業務情境的 AI 應用展示，結合 Prompt Engineering 與即時互動介面，呈現 LLM 在實際場景的落地。', // 佔位
      url: 'https://project-giapd-git-cathaydemo-aaronpopyoursouls-projects.vercel.app/',
      tags: ['Vue 3', 'Prompt Engineering', 'LLM'],
    },
    {
      name: 'WITS Hackathon — AI 對話應用', // 佔位
      description:
        '黑客松實作項目，以 LLM 為核心建構的互動式 AI 對話介面，展示快速原型設計與 AI 整合能力。', // 佔位
      url: 'https://wits-hackathon-one.vercel.app/chat',
      tags: ['LLM', 'AI Chat', 'Hackathon'],
    },
  ],
}
