# MUSE 加入 VINCENT 旅遊日誌

Vincent 在 Codex、Grok Bot 或 Meta Muse 說「備忘 吃」，都要存進同一份正式收藏。收到店名、截圖或連結就可以開始查。每次都讀 main 分支的[共同作業說明](https://github.com/vincentlai123/travel-log/blob/main/AGENTS.md)和[最新收藏](https://github.com/vincentlai123/travel-log/blob/main/places.json)。

## 第一次在 Muse 對話貼上這段

> 請把 VINCENT 旅遊日誌設為我的收藏專案，依 https://github.com/vincentlai123/travel-log/blob/main/AGENTS.md 跟 Codex、Grok Bot 共用同一份收藏。請先讀取 `vincentlai123/travel-log` 的 `main:places.json`，數出 `entries` 的總筆數，回報最大 id 及該筆店名。請檢查你在這個對話可使用的 GitHub 連線能否更新檔案；若需要授權，直接帶我開啟連線畫面。等我給你下一筆真實備忘時再寫入。

## 連接 GitHub

可直接對 Muse 說「幫我連接 GitHub」，或到 Muse 的 **Settings → Connectors** 查看帳號可用的連接器。若畫面提供儲存庫選擇，選 Vincent 的 `travel-log`。更新收藏需要儲存庫內容的讀寫權限（Contents: read and write）。請在正式授權畫面完成設定。[Meta 連接器說明](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/) · [GitHub 應用程式授權說明](https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-a-third-party)

如果清單裡找不到 GitHub，可請 Muse 依 Meta 的自訂連接器流程，檢查能否使用 GitHub 官方服務 `https://api.githubcopilot.com/mcp/`。如帳號僅能讀取，可先查店家並回覆待存資料，清楚標示「尚未寫入」。[GitHub 官方連線文件](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md)

## 第一筆真實收藏

1. Vincent 給店名後，自行查證分店、招牌、地址與來源，寫一句能直接顯示在清單上的「特色」，再依共同作業說明補齊詳情。
2. 讀最新資料、查重，依剛讀到的檔案版本寫回 `main:places.json`。若另一個 AI 先更新，重讀後合併。已有同筆收藏就保留原編號。
3. 寫入後從 GitHub 重讀並核對 id 與店名，再回覆店家特色、該次 GitHub 提交連結，以及[正式清單](https://vincentlai123.github.io/travel-log/)的店家搜尋連結。第一次收到這些結果，Vincent 就能核對 Muse 寫入的是三方共用的收藏。
2026-12-10：Meta Muse 已透過 GitHub 連接器讀取正式收藏，並更新本指南驗證寫入。
