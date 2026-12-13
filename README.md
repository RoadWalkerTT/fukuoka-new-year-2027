# 福岡年末年始 2026–2027 編年誌（Fukuoka New Year Almanac）

專為 2026 年末至 2027 年初（`2026/12/29` 至 `2027/01/05`）前往日本福岡自由行旅客打造的互動式旅遊編年網站。

## 核心功能

1. **當日營業雷達（Daily Live Directory）**：切換跨年 8 天任一日期，即時檢視博多、天神・中洲、百道濱・海灣、太宰府・近郊共 25 處核心商場、景點與神社的精準營業時間、樓層餐飲差異與實戰策略。
2. **跨年 8 日營業狀態總矩陣（8-Day Master Timetable）**：一頁橫向對照 12/29 至 01/05 營業、縮短營業、初売り與休館狀態。
3. **元旦限定活動與終夜鐵道指南**：收錄 2026/09 重啟的太宰府天滿宮御本殿首度初詣、光の街・博多 15 週年點燈、1/3 筥崎宮玉取祭（玉せせり）、福岡地鐵跨年臨時列車與西鐵太宰府終夜運行。
4. **我的元旦行程袋＋休館地雷偵測**：將感興趣的地點排入各日行程，自動標記「當日休館衝突」並推薦同區開放備案，支援一鍵套用實戰動線與複製文字分享。

## 技術架構

- React 19 + TypeScript 5
- Vite 6 + Tailwind CSS v4
- Lucide React Icons
- Vercel Static Deployment + GitHub Actions CI/CD

## 本地開發

```bash
npm install
npm run dev
```

## 建置正式版

```bash
npm run build
npm run preview
```

## GitHub ＋ Vercel 自動部署說明

本專案已內建 [vercel.json](./vercel.json) 與 [.github/workflows/deploy-vercel.yml](./.github/workflows/deploy-vercel.yml)：

1. **方式 A（推薦：Vercel 原生 GitHub 整合）**
   - 將本倉庫推送至 GitHub 後，於 [Vercel Dashboard](https://vercel.com/new) 選擇匯入此 Repository。
   - Vercel 會自動讀取 `vercel.json`（Vite 框架、`npm run build`、`dist` 目錄），之後每次 `git push` 至 `main` 分支皆會自動建置並部署至正式環境，Pull Request 亦會自動生成 Preview URL。
2. **方式 B（GitHub Actions CLI 自動部署）**
   - 於 GitHub Repository Settings → Secrets and variables → Actions 新增：
     - `VERCEL_TOKEN`
     - `VERCEL_ORG_ID`
     - `VERCEL_PROJECT_ID`
   - 推送至 `main` 後，GitHub Actions 會先執行 TypeScript 檢查與生產建置，再自動透過 Vercel CLI 發布至正式站。
