# ICMN Lab 網站：維護者說明

國立東華大學 ICMN 實驗室網站。原本是校內主機上的 WordPress，現在改寫成 Astro 靜態網站，部署在 GitHub Pages：https://icmnlabforreal.github.io/

> **目前狀態：已公開（2026-12 經指導教授同意）。** 原始碼倉庫 `icmnlabForReal/icmnlabforreal.github.io` 是**公開**的，任何人都看得到倉庫內所有檔案與提交紀錄。
> 不要把完整 Email、內部網路資訊（IP、主機管理介面）或其他不該公開的內容提交進倉庫。

## 技術架構

| 項目 | 內容 |
|---|---|
| 框架 | [Astro](https://docs.astro.build) 7（`astro` 是唯一的相依套件） |
| 執行環境 | Node.js 22 以上（開發時用的是 26） |
| 產出 | 純靜態 HTML/CSS/少量 JS，輸出到 `dist/`；沒有後端、沒有資料庫 |
| 內容 | Astro Content Collections：YAML（成員、專題、媒體集）與 Markdown（最新消息），用 zod schema 驗證 |
| 圖片 | `astro:assets` 在建置時自動壓縮並轉成 WebP；原圖放在 `src/assets/` |
| 樣式 | 原生 CSS：全站變數在 `src/styles/global.css`，各元件用 Astro scoped `<style>` |
| 多語系 | 自製的輕量 i18n（`src/i18n.ts`），中文在 `/`，英文在 `/en/` |

設計原則：
- 不加 UI 框架（React/Vue）或 CSS 框架。
- 不增加新的相依套件，除非有明確理由。
- 一般維護只改資料檔，不需要改版面程式。

## 常用指令

```bash
npm install        # 第一次
npm run dev        # 開發模式 http://localhost:4321（存檔自動更新）
npm run build      # 建置到 dist/；資料欄位填錯會在這一步報錯並指出位置
npm run preview    # 預覽 dist/（建置後要重新整理頁面）
```

Windows 剛裝好 Node.js 時，舊的終端機找不到 `node`。開新視窗，或在 PowerShell 執行：
`$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`

本專案沒有測試框架，也沒有安裝 `@astrojs/check`。驗證方式是 `npm run build` 必須成功，再用瀏覽器檢查電腦版和手機版（約 390px 寬）。

## 目錄結構

```
icmn-site/
├── astro.config.mjs        部署設定（site）
├── .github/workflows/deploy.yml  push 到 main 後自動建置並發布到 GitHub Pages
├── public/favicon.png      不經處理、原樣輸出的檔案
├── README.md               給學生的簡易維護說明
├── CLAUDE.md               本檔：架構與維護規則
├── AGENTS.md               Astro 範本附的 AI 代理說明
└── src/
    ├── site.config.ts      網站名稱、導覽列、指導教授完整資料、外部連結、共用函式
    │                       （url()、cohortOf()、obfuscateEmail()）
    ├── i18n.ts             語言清單、介面文字字典 ui.zh / ui.en、href()、pick()、langPaths()
    ├── content.config.ts   四個 collection 的 schema（members / projects / gallery / news）
    ├── data/
    │   ├── members.yaml    成員（key = 學號）
    │   ├── projects.yaml   大學部專題（每學年度一筆）
    │   └── gallery.yaml    媒體集
    ├── content/news/*.md   最新消息，一則一檔，檔名 = 網址（例：2023-01-15-e-system）
    ├── assets/
    │   ├── brand/logo.png
    │   ├── members/<學號>.jpg、professor.jpg
    │   └── gallery/*.jpg
    ├── styles/global.css   色彩變數、深色模式、.container/.section/.card/.btn/.tag/.grid 等共用 class
    ├── layouts/Base.astro  <html>、頁首（導覽列、語言切換、手機選單）、頁尾、noindex
    ├── components/
    │   ├── PageHeader.astro  各頁標題區
    │   ├── MemberCard.astro  成員卡片（頭像、姓名、外籍生標籤、論文、Email、ORCID）
    │   ├── Avatar.astro      照片或預設頭像
    │   ├── NewsList.astro    消息列表
    │   └── Todo.astro        「待補」虛線提示框
    └── pages/[...lang]/    所有頁面；每頁同時產生中文（lang 未定義）與英文（lang = 'en'）
        ├── index.astro       首頁
        ├── professor.astro   指導教授
        ├── members.astro     成員（依身分分區、依學年度折疊）
        ├── projects.astro    大學部專題
        ├── gallery.astro     媒體集（<dialog> 燈箱）
        ├── resources.astro   資源連結
        └── news/index.astro、news/[id].astro
```

## 多語系規則

- 每個頁面都匯出 `export const getStaticPaths = langPaths;`，用 `getLang(Astro.params.lang)` 取得語言，再把 `lang` 傳給 `<Base>` 和元件。
- 站內連結一律用 `href(lang, '/path/')`，不要寫死。這個函式會處理 `/en` 前綴和部署用的 `base`。
- 介面文字放在 `src/i18n.ts` 的 `ui`。中文和英文的 key 必須一致，用 `useT(lang)('key')` 取用。
- 資料欄位以 `En` 結尾的是英文版用的，例如 `nameEn`、`thesisEn`、`titleEn`、`captionEn`、`summaryEn`、`officeEn`。用 `pick(lang, zh, en)` 取值，英文沒填時會顯示中文。
- 正式名稱（論文題目、專題題目、獎項）沒有官方英文時，留空讓英文版顯示中文，**不要自行編造官方英文名稱**。
- 最新消息的內文只有中文，英文版文章頁會顯示「available in Chinese only」。

## 資料慣例

### 學號規則（東華大學）

學號共 9 碼，格式是「學制 1 碼 + 入學學年度 3 碼 + 系所與流水號 5 碼」：

| 開頭 | 學制 | 範例 | 解讀 |
|---|---|---|---|
| `4` | 學士 | `411X2XXXX` | 11X 學年度入學的大學部學生 |
| `6` | 碩士 | `611521248` | 115 學年度入學的碩士生 |
| `8` | 博士 | `811X2XXXX` | 11X 學年度入學的博士生 |

- 這三種開頭都是**合法**的學號。看到 `8` 開頭的學號，不要回報成錯誤。
- 學號代表的是**取得該學號時**的學制與學年度。學生從碩士升上博士時，學校會發新的 `8` 開頭學號。
  - 目前 Vytaras Juraska（博士生）用的還是碩士班學號 `611121307`。
  - 實驗室還有多位博士生沒放上網站，學號待確認。
  - 取得正確學號前，**不要自行猜測或更改**這些學號。
- 學號格式不符這個規則時（不是 4/6/8 開頭，或不是 9 碼），`cohortOf()` 會讓建置失敗，並指出是哪一個學號。

### 成員 `src/data/members.yaml`
- 用學號當 key，並加上引號，例如 `"611521248":`。
- **入學學年度由學號自動判斷**（`site.config.ts` 的 `cohortOf()`，依照上面的學號規則）。不要另外填 cohort 欄位。
- `role` 的值：`phd` 博士生、`master` 碩士生、`international` 在學外籍碩士生、`alumni` 已畢業。
- `international: true` 代表外籍生。升上博士或畢業後仍保留這個欄位，卡片上會顯示「外籍生」標籤；`role: international` 分區裡的成員不顯示標籤。
- 成員頁分成 博士生 → 碩士生 → 外籍生 → 已畢業 四區，每區依學年度（新到舊）用 `<details>` 折疊。在學各區預設展開最新一屆，已畢業預設全部收合。
- 照片放在 `src/assets/members/<學號>.jpg`，再在資料中加 `photo: ../assets/members/<學號>.jpg`。路徑是相對於 YAML 檔。**只放本人照片**，沒有照片就省略這個欄位，會顯示預設頭像。
- Email 不寫在 YAML：卡片依學號自動顯示 `學號 [at] gms.ndhu.edu.tw`，不產生 mailto 連結。只有非學校信箱才填 `email` 欄位（倉庫是公開的，填了就會公開）。

### 其他資料
- 指導教授：`site.config.ts` 的 `professor`，資料來源是老師的個人網站 https://sites.google.com/view/martinchien/home 。列表類欄位每筆都有 `zh` / `en`；經歷的 `to: ''` 代表現任。
- 媒體集：`gallery.yaml` 每筆都要填 `type`，`lab`（實驗室設施）或 `activity`（活動紀錄，例如聚餐、出遊）。媒體集頁依此分區，首頁「實驗室環境」只取 `lab` 的最新 3 張。
- 最新消息的 frontmatter 有 `title`、`date`、`category`（實驗室消息 / 計畫，英文對照在 `i18n.ts` 的 `categories`）、`summary` 和對應的 En 欄位。影片要用 `youtube-nocookie.com` 嵌入，外層包 `<div class="video">`。
- 專題：`items: []` 會顯示「待補」框。學生只列姓名，**不列學號**。
  - 每個學年度可以加 `awardsOnly: true` 和 `source`（來源網址）。每組可以加 `award: { rank, group }`，`rank` 只能是第一名／第二名／第三名／優勝／佳作。
  - 111–114 學年度的資料取自資工系網站的「畢業專題得獎名單」公告。系網只公布得獎組別，而且名單是圖片，所以這幾年的名單需要人工判讀，也只收錄得獎組別。
  - 外籍生姓名本身可能含逗號（例：`"MORALES, OLIVER"`），在 YAML 要加引號。英文版用分號分隔組員。

## 樣式慣例

- 顏色一律用 `global.css` 的變數：`--navy`、`--teal`、`--teal-strong`、`--teal-soft`、`--text`、`--muted`、`--bg`、`--surface`、`--border`、`--radius`、`--shadow`。深色模式由 `prefers-color-scheme` 自動切換。
- 響應式格線用 `grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr))`。其中的 `min(…, 100%)` 是為了避免手機版水平溢出。
- 手機版選單在 900px 以下切換。修改版面後，要在約 390px 寬的畫面確認。

## 安全與隱私規則（重要）

- 不放任何內部網路資訊：校內 IP、Proxmox 管理網址或登入畫面、網路架構圖、帳號密碼。
  - 舊站的「網路架構圖」文章和「類 5G 通訊實作場域」照片就是因為這個原因被排除的。
  - 新增照片前，先檢查螢幕畫面裡有沒有這類資訊。
- 學生學號只出現在 Email 中，而且是遮蔽後的格式。專題頁不列學號。
- 舊 WordPress 的匯出檔放在專案外的 `../export/`，只作為參考來源，不要提交到倉庫。

## 對外連線方式（部署）

這是靜態網站，不需要伺服器或容器：

```
維護者 push 到 GitHub main 分支
  → GitHub Actions 執行 .github/workflows/deploy.yml（官方 withastro/action，npm run build）
  → 把 dist/ 發布到 GitHub Pages（GitHub 的全球 CDN，自動 HTTPS）
  → 訪客瀏覽 https://icmnlabforreal.github.io/
```

- GitHub 帳號：`icmnlabForReal`（登入信箱 icmnlab2@gmail.com）。倉庫名稱是 `icmnlabforreal.github.io`，所以網站在網域根目錄，`astro.config.mjs` 不需要 `base`。
- 倉庫 Settings → Pages → Source 設為 GitHub Actions。部署進度在倉庫的 Actions 分頁查看。
- 倉庫必須是公開的（GitHub Free 方案只能從公開倉庫發布 Pages）。
- 之後要改用學校網域：向學校電算中心申請 DNS CNAME 指向 `icmnlabforreal.github.io`，在 `public/CNAME` 寫入網域，把 `astro.config.mjs` 的 `site` 改成該網域，並在 Pages 設定勾選 Enforce HTTPS。
- 舊 WordPress 是否關閉，等新站運作穩定後再決定（舊站軟體都已停止維護）。

## 待補與待確認

- 111 學年度大學部專題：舊站原本就是空白。
- 實驗室英文全名不一致：Logo 寫「Intelligent Communication Mobile Network Lab」，老師網站寫「Intelligent Computing and Mobile Network Lab」。待確認以哪個為準（`site.fullName`）。
- 老師頁的電話 (03) 890-5060，在老師網站上是列在實驗室底下。
- Vytaras Juraska（博士生）目前使用碩士班學號 `611121307`，博士班學號（8 開頭）待確認。其他博士生尚未加入網站，學號也待確認。
- 多數成員還沒有本人照片。

## 維護注意事項

- 路徑含有 `[...lang]`，PowerShell 要用 `-LiteralPath`。方括號在 PowerShell 會被當成萬用字元，建立資料夾或搬檔時容易出錯。
- 不要用 PowerShell 5.1 的 `Get-Content -Raw | Set-Content` 修改含中文的檔案。它會用系統編碼讀取，造成亂碼。請用編輯器或 UTF-8 工具。
- 修改前先讀檔；優先做最小、安全的修改；沿用現有的元件和 helper，例如 `href`、`pick`、`useT`、`cohortOf`、`MemberCard`、`Todo`。
