# Pixel Art Quiz Game (像素風闖關問答)

這是一個基於 React + Vite 開發的復古像素風格問答遊戲。玩家輸入 ID 即可開始挑戰，系統會從 Google Sheets 隨機抓取題目，並將成績寫回 Google Sheets。

---

## 🛠️ 安裝與執行 (Installation)

### 1. 下載專案與安裝依賴
確保您已安裝 Node.js (建議 v20 以上)。

```bash
# 安裝所有套件
npm install
```

### 2. 本地開發
啟動開發伺服器，預設會開啟 `http://localhost:5173`。

```bash
npm run dev
```

---

## ☁️ Google Sheets & Apps Script 設定 (Backend Setup)

本專案使用 Google Sheets 作為資料庫，Google Apps Script (GAS) 作為 API 後端。

### 步驟 1：建立 Google Sheet
請建立一個新的 Google Sheet，並重新命名下方的**工作表 (Tabs)**：

1.  **工作表 1 名稱**：`題目`
2.  **工作表 2 名稱**：`回答`

### 步驟 2：設定欄位 (Columns)

請將以下標題複製貼上到對應工作表的第一列 (Row 1)：

**表 1：`題目`**
| A | B | C | D | E | F | G |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **題號** | **題目** | **A** | **B** | **C** | **D** | **解答** |

**表 2：`回答`**
| A | B | C | D | E | F | G |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ID** | **闖關次數** | **總分** | **最高分** | **第一次通關分數** | **花了幾次通關** | **最近遊玩時間** |

### 步驟 3：設定 Google Apps Script
1.  在 Google Sheet 中，點擊上方選單的 **擴充功能 (Extensions)** > **Apps Script**。
2.  將編輯器中的 `Code.gs` 內容全部刪除。
3.  複製並貼上專案中 `GAS_README.md` 內的程式碼（或下方附錄的程式碼）。
4.  按下 `Ctrl + S` 存檔。

### 步驟 4：部署 API
1.  點擊右上角 **部署 (Deploy)** > **新增部署 (New deployment)**。
2.  **選取類型**：點擊齒輪圖示 ⚙️ > **網頁應用程式 (Web app)**。
3.  **說明**：隨意填寫（例如：Pixel Game API）。
4.  **執行身分 (Execute as)**：`我 (Me)`。
5.  **存取權 (Who has access)**：**`所有人 (Anyone)`** (這點非常重要！)。
6.  點擊 **部署 (Deploy)**。
7.  複製產生的 **網頁應用程式網址 (Web App URL)**。

### 步驟 5：連線至前端
1.  回到此專案資料夾。
2.  複製 `.env.example` 並改名為 `.env`。
3.  將剛剛複製的 URL 填入：
    ```env
    VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/你的部署ID/exec
    ```
4.  重啟開發伺服器 (`npm run dev`)。

---

## 🧪 測試題目範本：生成式 AI 基礎知識 (Sample Data)

您可以直接複製這份表格的內容（不含標題列），貼入 Google Sheet 的 **`題目`** 工作表中（從 A2 開始貼）。

| 題號 | 題目 | A | B | C | D | 解答 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | ChatGPT 中的 "GPT" 代表什麼？ | Generative Pre-trained Transformer | Google Pro Transformer | General Processing Tool | Graphic Pre-rendering Tech | A |
| 2 | 在生成式 AI 術語中，「幻覺 (Hallucination)」是指？ | AI 生成看起來真實但錯誤的資訊 | AI 拒絕回答問題 | AI 顯示圖片而非文字 | AI 當機了 | A |
| 3 | 下列何者是用來產生「圖片」的生成式模型技術？ | LLM (大型語言模型) | Diffusion Model (擴散模型) | SQL Database | RNN | B |
| 4 | 「Prompt」在與 AI 互動時的意思是？ | AI 的輸出結果 | 系統錯誤訊息 | 使用者輸入的指令或提示詞 | 電腦的開機畫面 | C |
| 5 | 下列哪個參數通常用來控制 AI 回答的「隨機性」或「創意度」？ | Volume (音量) | Speed (速度) | Temperature (溫度) | Battery (電量) | C |
| 6 | RAG (檢索增強生成) 的主要目的是？ | 讓 AI 畫圖更好看 | 結合外部資料庫提高回答準確度 | 加快運算速度 | 減少電力消耗 | B |
| 7 | 在 LLM 中，「Token」通常指的是？ | 區塊鏈代幣 | 登入密碼 | 模型處理文字的基本單位 | 遊戲金幣 | C |
| 8 | 下列哪家公司開發了 GitHub Copilot？ | Apple | GitHub (Microsoft) | Netflix | Amazon | B |
| 9 | 「Few-shot Prompting」的技巧是？ | 給 AI 幾個範例讓它模仿 | 只給 AI 一個字 | 對 AI 生氣 | 不給任何提示 | A |
| 10 | 什麼是「Context Window (上下文窗口)」？ | 螢幕亮度 | AI 單次對話能記憶/處理的資訊量上限 | 作業系統的視窗 | AI 的思考時間 | B |

---

## 🚀 自動部署到 GitHub Pages (Deployment)

本專案已設定好 GitHub Actions，只要推送程式碼到 `main` 分支即可自動部署。但您需要先設定 Secrets：

### 步驟 1：設定 GitHub Secrets
1. 進入您的 GitHub 儲存庫頁面。
2. 點擊 **Settings** > **Secrets and variables** > **Actions**。
3. 點擊 **New repository secret**。
4. 新增以下變數：
    - **Name**: `VITE_GOOGLE_APPS_SCRIPT_URL`
    - **Value**: (您的 Google Apps Script Web App URL)
5. (選填) 您也可以設定 `VITE_PASS_THRESHOLD` 或 `VITE_QUESTION_COUNT`，否則將使用預設值。

### 步驟 2：啟用 Pages
1. 點擊 **Settings** > **Pages**。
2. 在 **Build and deployment** 下的 Source 選擇 **GitHub Actions**。

### 步驟 3：推送程式碼
```bash
git add .
git commit -m "feat: setup project"
git push origin main
```
部署完成後，您可以在 Repository 首頁右側或 Actions 分頁看到您的網站連結！
```
src/
├── api/            # 與 Google Apps Script 通訊的 API
├── components/     # PixelCard, PixelButton 等 UI 元件
├── hooks/          # 遊戲邏輯 (useGame)
├── screens/        # 頁面 (Home, Game, Result)
├── styles/         # 全域樣式與變數 (CSS Setup)
└── App.jsx         # 主程式入口
```

## 🎮 操作說明
1.  進入首頁，輸入任意 ID（例如此使用者的英文名）。
2.  點擊 **INSERT COIN**。
3.  系統會載入題目與對應的 Pixel Boss。
4.  答題直到結束，查看分數與特效！
