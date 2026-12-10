# 旅遊日誌使用指南

用手機或電腦開啟 https://vincentlai123.github.io/travel-log/ 即可看正式清單。點店名可看地址、電話、營業時間和來源，也可按地區、分類及專題篩選。

在 Codex「VINCENT旅遊日誌」或已接好 GitHub 的 Grok Bot「吃喝玩樂」說「備忘 吃」，再貼店名、照片或網址。兩邊都查證店家、核對重複資料，並寫入 GitHub `vincentlai123/travel-log` 的 `main:places.json`。回到已開啟的正式清單分頁時，網站會重新載入。

## 原本的 Grok Bot「吃喝玩樂」

這個 Bot 已在 2026-12-06 更新[第 80 筆收藏](https://github.com/vincentlai123/travel-log/commit/0950fcb6856c75b5e2621a177adb958f20d2eedb)，也備份過當時的 122 筆。繼續使用原 Bot 既有的 GitHub 連線。遇到筆數不同，先開正式清單核對，再檢查另一個頁面是否仍在顯示舊版本。

## 其他 Bot 首次設定

在原本的「吃喝玩樂」Bot 設定以下固定指示：

> 收到「備忘」時，讀取 https://github.com/vincentlai123/travel-log/blob/main/AGENTS.md ，依說明更新同一個儲存庫的 main 分支 places.json。查詢與推薦也讀同一份最新資料。完成後回覆正式清單的店家搜尋連結。原本的 Grok 旅遊頁面請連到正式清單，或改成直接讀取正式清單的 places.json。保留既有權限及尚未合併的收藏。

若 Bot 尚未連接 GitHub，可在該 Bot 開啟 [GitHub 連接器](https://x.ai/bot/plugin/48677658)，讓它能更新這個儲存庫的內容。兩端各用自己的連線。首次接上後，在 Grok 新增一筆真實收藏，再從正式清單核對店名；也可請 Grok 重新讀取 Codex 新增的店名驗證另一方向。詳見[共同作業說明](AGENTS.md)。
