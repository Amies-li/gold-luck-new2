# 橙富銀行 — 防詐流程原型

網銀 App「Gold Luck 守護」防詐功能互動原型，以純 HTML + CSS + React（CDN）實作，無需 build 工具，開箱即用。

## 📁 檔案結構

```
github-export/
├── index.html          # 主原型檔（所有頁面、樣式、邏輯、圖片均已內嵌）
├── icons.js            # 圖示模組
├── tweaks-panel.jsx    # Tweaks 面板元件
├── tweaks-app.jsx      # Tweaks 互動邏輯
└── README.md
```

> ✅ `index.html` 內的所有圖片已轉為 base64 內嵌，部署至 Vercel / GitHub Pages 不會掉圖。

## 🚀 部署至 Vercel

1. 將此資料夾推上 GitHub repo
2. 在 Vercel 匯入該 repo
3. Framework Preset 選 **Other**，Root Directory 留空
4. Deploy — 完成

## 🖥️ 本地預覽

因 `.jsx` 使用 Babel 即時編譯，需透過 HTTP 伺服器開啟：

```bash
# Python
python3 -m http.server 8080

# Node.js
npx serve .
```

## 📱 原型頁面流程

```
登入頁
 └─ 首頁
     └─ Gold Luck 守護首頁
         ├─ 防護設定（授權範圍 / 緊急聯絡人 / 同意書 / 家屬綁定 QR）
         ├─ 平日追蹤（長者帳戶狀態 / 通知紀錄）
         └─ 緊急通報按鈕（底部彈跳視窗）
             └─ 確認通報（165 反詐騙專線）
                 └─ 通報進度（案件時間軸）
```

## 🔗 外部依賴（CDN，需網路）

| 套件 | 版本 |
|------|------|
| React | 18.3.1 |
| ReactDOM | 18.3.1 |
| Babel Standalone | 7.29.0 |
| Noto Sans TC | Google Fonts |

## 📝 設計規格

- 尺寸：390 × 844 px（iPhone 模擬框架）
- 主色：橙富橘 `#e8813a` · 守護藍 `#1c789b` · 功能藍 `#26a2c9`
- 字型：PingFang TC / Noto Sans TC（後備）
