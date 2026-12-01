# ICMN Lab 網站

國立東華大學 ICMN 實驗室網站，使用 [Astro](https://docs.astro.build) 產生靜態網頁。

> 網站：https://icmnlabforreal.github.io/ 。改完 push 到 GitHub 的 main 分支，約 1–2 分鐘後自動更新。倉庫是公開的，不要提交完整 Email、內部 IP 等資訊。

## 本機預覽

需要 Node.js 22 以上版本。

```bash
npm install      # 第一次執行
npm run dev      # 開發模式：http://localhost:4321，存檔後畫面會自動更新
npm run build    # 建置到 dist/，有資料格式錯誤會在這一步報錯
```

## 常見維護工作

| 要做什麼 | 改哪裡 |
|---|---|
| 新增或修改成員 | `src/data/members.yaml`，key 填學號；入學學年度由學號自動判斷（611521248 → 115），不用另外填 |
| 成員照片 | 放進 `src/assets/members/`，檔名用學號，再在 `members.yaml` 加上 `photo:` |
| 成員畢業 | 把 `role` 改成 `alumni`，並補上 `thesis`；外籍生保留 `international: true`，卡片會顯示「外籍生」標籤 |
| 發布最新消息 | 在 `src/content/news/` 新增一個 `.md` 檔，可以複製現有的檔案來改 |
| 大學部專題 | `src/data/projects.yaml` |
| 媒體集照片 | 圖片放進 `src/assets/gallery/`，再在 `src/data/gallery.yaml` 新增一筆；`type` 必填，`lab`（實驗室設施）或 `activity`（活動紀錄） |
| 教授資訊、導覽列、外部連結 | `src/site.config.ts` |
| 介面文字（選單、標題、按鈕）的中英文 | `src/i18n.ts` |

## 中英文版

- 中文網址不變（`/members/`），英文版在 `/en/` 底下（`/en/members/`），頁首右上角可以切換。
- 每個頁面只有一份程式（`src/pages/[...lang]/`），會同時產生中、英文兩個版本。
- 資料裡以 `En` 結尾的欄位是英文版用的，例如 `nameEn`、`thesisEn`、`captionEn`、`titleEn`、`summaryEn`。沒填時英文版會顯示中文。
- 最新消息的內文目前只有中文，英文版會加上「僅提供中文」的說明。

圖片直接放原圖就好，建置時會自動壓縮並轉成 WebP。

**上傳照片前請先檢查**：畫面中不要出現螢幕上的 IP、帳號、管理介面等內部資訊。

## 目錄結構

```
src/
├── site.config.ts     網站名稱、導覽列、教授資訊、外部連結
├── i18n.ts            中英文介面文字與語言切換
├── content.config.ts  資料欄位定義（填錯欄位時，建置會報錯並指出位置）
├── data/              成員、專題、媒體集（YAML）
├── content/news/      最新消息（Markdown）
├── assets/            圖片
├── components/        共用元件
├── layouts/           頁首、頁尾
└── pages/[...lang]/    各頁面（中英文共用）
```
