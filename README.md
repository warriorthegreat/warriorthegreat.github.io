# 張焜傑的個人網站（Astro）

需要先安裝 Node.js。專案會使用自己的 Node 版本，不影響系統設定。

- `npm install`：第一次使用時安裝套件
- `npm run dev`：本機預覽（http://localhost:4321），會顯示草稿
- `npx astro dev stop`：停止在背景執行的預覽
- `npm run build`：產生正式網站到 `dist/`，不含草稿

| 想修改的內容 | 位置 |
|---|---|
| 文章 | `src/content/articles/`（複製 `_template.md`） |
| 專案 | `src/content/projects/` |
| 學經歷與聯絡方式 | `src/data/profile.json` |
| 首頁文字 | `src/pages/index.astro` |
| 顏色與字級 | `src/styles/global.css` |

合併到 `main` 之前，必須先設定以 GitHub Actions 建置並發布，否則線上網站會無法正常顯示。
