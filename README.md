# 📫 AutoReply：IG 留言關鍵字自動私訊（繁體中文版）

有人在你的 Reel 留言打關鍵字，就自動私訊他你準備好的連結。

AutoReply 是 [FewChat](https://github.com/jasonc00person/fewchat) 的繁體中文版。原作者是 [Jason Cooperson](https://www.instagram.com/jasoncooperson/)，本專案在他的開源作品上加入中文功能，依 [MIT 授權](LICENSE) 分享。

> [!IMPORTANT]
> **軟體免費，但正式使用需要付費。** 依原作者說明，需要 Cloudflare Workers Paid 方案，每月 US$5（稅另計，超過方案用量另外計費）。安裝和試用可以先用免費方案。AI 回覆是選用功能，另外付費給 Anthropic。

## 繁中版多了什麼

- **中文介面：** 後台和登入頁顯示繁體中文。少數沒翻到的字會顯示英文。目前沒有語言切換開關。
- **中文關鍵字：** 中文關鍵字出現在句子任何位置都算，例如設定「申請」，留言「我要申請」會觸發。英文關鍵字要是完整單字，旁邊接中文也可以（「求APP」會觸發 `APP`）。
- **全形標點：** 多個關鍵字可以用 `,`、`，` 或 `、` 分隔。
- **中文補救回覆：** 私訊被 Instagram 拒絕時，會在留言下公開回覆，請對方私訊關鍵字。內建 4 種說法。只有設定了公開回覆的自動化才會這樣做。

> 中文關鍵字是「包含就算」，所以「不想申請」也會觸發「申請」。請挑不容易誤觸的詞。

## 功能

- **留言自動私訊：** 可指定單一貼文、所有貼文或下一篇貼文，也能同時公開回覆留言。
- **限動與私訊觸發：** 限動回覆、限動提及、私訊關鍵字、第一次傳訊的人。
- **視覺化流程編輯器：** 按鈕、快速回覆、延遲、條件、A/B 分流、標籤。
- **收件匣與聯絡人：** 查看對話、手動回覆、搜尋、分類。
- **數據：** 訊息數、觸及人數、回覆率、點擊率。
- **AI 回覆（測試版，選用）：** 預設關閉，要自己寫好內容才能開啟。見 [docs/AI.md](docs/AI.md)（英文）。

## 開始之前要準備

| 項目 | 說明 |
| --- | --- |
| Instagram **專業帳號** | 商業或創作者帳號 |
| Facebook 帳號和粉絲專頁 | 用來建立你自己的 Meta App。粉專要和 IG 連結，沒有的話可以建一個空的 |
| Cloudflare 帳號 | 程式和資料庫放在這裡（費用見上方） |
| 電腦、[Node.js](https://nodejs.org) 22 以上、[git](https://git-scm.com) | Mac、Windows、Linux 都可以 |

依原作者估計，安裝約需 45 分鐘，大部分時間在 Meta 開發者網站上點設定。

**每個人都要安裝自己的一套**，用自己的 Cloudflare、Meta App 和 IG 帳號。一套對應一個 IG 帳號。

## 安裝

打開終端機（Windows 用 PowerShell），下載程式：

```bash
git clone https://github.com/LucyT6/AutoReply.git
```

```bash
cd AutoReply
```

接著選一種方式。

### 方式一：讓 Claude Code 帶你做（建議新手）

安裝設定畫面和說明大多是英文。[Claude Code](https://claude.com/claude-code) 可以用中文一步步帶你做（需要可使用 Claude Code 的帳號）。

```bash
claude
```

然後輸入：

> 幫我設定，全程用繁體中文解釋

### 方式二：自己執行

```bash
npm run setup
```

它會用英文問你幾個問題：

1. 你的 Instagram 帳號名稱
2. 你的名字或品牌名稱
3. 聯絡 Email

另外可能會問網站，以及私訊要附的連結。**名稱和 Email 會顯示在你的公開隱私權頁面**，請填可以公開的資料。

跑完會產生 `MY-SETUP.md`，裡面是你的後台網址、密碼和 Meta 設定步驟。中途停下沒關係，再執行一次會接著做。程式和安裝過程裡仍會看到原名 FewChat，這是正常的。

設定完成後檢查是否正常：

```bash
npm run check
```

## 第一個自動化

英文安裝訊息裡的「Your first automation」就是這一段。

1. 打開後台，點「自動化」，新增一個自動化。
2. 選「留言關鍵字 → 私訊連結」範本，選貼文並輸入關鍵字。
3. 編輯私訊內容，把連結放在按鈕上。
4. 按「測試」拿到 3 位數代碼，用**另一個 IG 帳號**私訊這組代碼給自己，確認流程。
5. 按「發佈」。

按鈕和快速回覆在 Instagram 手機版才會顯示。

## 使用前請知道

- 只使用 Instagram 官方 API。遵守 Meta 的規定仍是你的責任，本專案無法保證帳號不會被限制。
- 自動訊息只能在對方最後一次傳訊、留言或點按鈕後的 24 小時內發送。
- 短時間大量留言時，Instagram 可能拒絕部分私訊。程式會排隊重試，仍無法保證每一則都送達。
- 輪替回覆只是減少重複文字，不代表能避開限制。想改內容，修改 [src/comments.ts](src/comments.ts) 裡的 `FALLBACK_REPLIES` 和 `BACKLOG_REPLIES`（保留 `{kw}`），再執行 `npm run setup`。
- 沒辦法自動私訊新粉絲。
- 如果開啟 AI 回覆，部分地區規定要告知對方是機器人回覆。

## ⚠️ 不要分享的東西

- `.env`、`.dev.vars`：密碼和金鑰
- `MY-SETUP.md`：後台網址和密碼
- `fewchat.config.json`：你的帳號設定

git 預設會忽略這些檔案。**但用 GitHub 網頁拖拉上傳不會套用忽略規則。** 截圖、錄影、回報問題時也不要拍到或貼出它們。

## 常用指令

| 指令 | 用途 |
| --- | --- |
| `npm run check` | 檢查是否運作正常 |
| `npm run setup` | 改完設定或程式後重新上線 |
| `npm run preview` | 在自己電腦用假資料試看後台，不會真的發訊息 |
| `npm run update` | 從你下載的來源取得新版並上線 |

**更新：** `npm run update` 抓的是你下載來源的版本。原版 FewChat 的更新要等繁中版合併後才會出現。如果你改過程式而更新停住，可以請 Claude Code「合併最新版並保留我的修改」。

## 遇到問題

先執行 `npm run check`，再看 [疑難排解](docs/TROUBLESHOOTING.md)（英文）。回報問題時附上檢查結果，貼出前先把帳號、網址等個人資料遮掉。

其他文件：[運作原理](docs/HOW-IT-WORKS.md)、[原版英文說明](README.en.md)。這些英文文件沿用 FewChat 名稱。

## 授權與聲明

[MIT License](LICENSE)。原始專案 FewChat © 2026 Jason Cooperson。

本專案是獨立專案，與 Manychat、Meta、Instagram、Cloudflare、Anthropic、Skool 沒有任何合作或背書關係。相關名稱為各公司的商標。
