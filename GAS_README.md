# Google Apps Script Setup Guide

為了讓遊戲能正確讀取題目與儲存分數，請依照以下步驟設定您的 Google Sheet 與 Apps Script。

## 1. Google Sheet 設定

請確認您的試算表有以下兩個工作表（Tab）：

### 工作表 1：`題目`
欄位順序（第一列）：
`A1: 題號`, `B1: 題目`, `C1: A`, `D1: B`, `E1: C`, `F1: D`, `G1: 解答`

範例資料：
| 題號 | 題目 | A | B | C | D | 解答 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 前端框架 React 是由哪家公司開發？ | Google | Meta (Facebook) | Amazon | Microsoft | B |
| 2 | 像素風英文是？ | Voxel | Pixel | Vector | Polygon | B |

### 工作表 2：`回答`
欄位順序（第一列）：
`A1: ID`, `B1: 闖關次數`, `C1: 總分`, `D1: 最高分`, `E1: 第一次通關分數`, `F1: 花了幾次通關`, `G1: 最近遊玩時間`

---

## 2. Google Apps Script (GAS) 程式碼

請點選試算表上方的 **擴充功能** > **Apps Script**，將 `Code.gs` 的內容完全替換為以下程式碼：

```javascript
const SHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();
const QUESTION_SHEET_NAME = '題目';
const ANSWER_SHEET_NAME = '回答';

function doGet(e) {
  // 處理 CORS 與 GET 請求
  const count = e.parameter.count || 5;
  const action = e.parameter.action;
  
  if (action === 'getQuestions') {
    return getQuestions(count);
  }
  
  return jsonResponse({ status: 'error', message: 'Unknown action' });
}

function doPost(e) {
  // 處理 POST 請求 (提交分數)
  try {
    const data = JSON.parse(e.postData.contents);
    return submitResult(data);
  } catch (error) {
    return jsonResponse({ status: 'error', message: error.toString() });
  }
}

function getQuestions(count) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(QUESTION_SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  // 移除標題列
  const header = rows.shift();
  
  // 簡單隨機洗牌
  const shuffled = rows.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);
  
  const questions = selected.map(row => ({
    id: row[0],
    title: row[1],
    options: [row[2], row[3], row[4], row[5]],
    answer: row[6]
  }));
  
  return jsonResponse({ status: 'success', questions: questions });
}

function submitResult(data) {
  // data: { id, score, passed }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ANSWER_SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  const header = rows.shift(); // 移除標題
  
  let userRowIndex = -1;
  // 尋找 ID (皆轉為字串比較)
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]) === String(data.id)) {
      userRowIndex = i + 2; // +2 因為 0-indexed 且移除了 header (Row 1)
      break;
    }
  }

  const now = new Date();
  
  if (userRowIndex === -1) {
    // 新用戶
    // ID, 闖關次數, 總分, 最高分, 第一次通關分數, 花了幾次通關, 最近遊玩時間
    const newRow = [
      data.id, 
      1, 
      data.score, 
      data.score, 
      data.passed ? data.score : '', 
      data.passed ? 1 : '', 
      now
    ];
    sheet.appendRow(newRow);
  } else {
    // 舊用戶 - 更新
    // 取得目前資料
    // Range: Row, Col, NumRows, NumCols
    // 欄位: B(2):次數, C(3):總分, D(4):最高分, E(5):第一次, F(6):次數花費, G(7):時間
    
    const range = sheet.getRange(userRowIndex, 1, 1, 7);
    const currentRow = range.getValues()[0];
    
    let attempts = Number(currentRow[1]) + 1;
    let currentTotal = data.score; // 依需求，總分顯示當次？或累計？ 假設為當次
    let maxScore = Math.max(Number(currentRow[3]), data.score);
    let firstClearScore = currentRow[4];
    let attemptsToClear = currentRow[5];
    
    // 若通過
    if (data.passed) {
      if (firstClearScore === '' || firstClearScore === null) {
        firstClearScore = data.score; // 第一次通關分數 (不覆蓋，只填空)
      }
      if (attemptsToClear === '' || attemptsToClear === null) {
        attemptsToClear = attempts; // 花了幾次通關 (不覆蓋)
      }
    }
    
    // 更新 Row
    // ID 保持不變
    const updatedRow = [
      currentRow[0],
      attempts,
      currentTotal,
      maxScore,
      firstClearScore,
      attemptsToClear,
      now
    ];
    
    range.setValues([updatedRow]);
  }
  
  return jsonResponse({ status: 'success' });
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doOptions(e) {
    // 處理 CORS Preflight (若需要)
    return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
```

## 3. 部署

1. 點擊右上角 **部署 (Deploy)** > **新增部署 (New deployment)**。
2. 類型選擇 **網頁應用程式 (Web app)**。
3. 存取權 (Who has access) 選擇 **所有人 (Anyone)**。
4. 點擊 **部署 (Deploy)**。
5. 複製產生的 **網頁應用程式網址 (Web App URL)**。
6. 將此網址貼回專案的 `.env` 檔案中：`VITE_GOOGLE_APPS_SCRIPT_URL=你的網址`。

> **注意**：每次修改 Apps Script 程式碼後，都需要選擇 **管理部署 (Manage deployments)** > **編輯** > **新版本 (New version)** > **部署**，才會生效。
