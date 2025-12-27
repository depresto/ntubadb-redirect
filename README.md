# NTUBADB 重定向服務

這是一個簡單的重定向服務，將所有請求重定向到 `https://ntubadb.zeabur.app/{path}`。

## 功能

- 保留原始路徑和查詢參數
- 使用 301 永久重定向（SEO 友好）
- 支援所有路徑

## 本地開發

```bash
npm install
npm start
```

服務將運行在 `http://localhost:3000`

## 部署到 Heroku

1. 安裝 Heroku CLI
2. 登入 Heroku：`heroku login`
3. 創建新應用：`heroku create your-app-name`
4. 部署：`git push heroku main`

## 環境變數

- `PORT`: Heroku 會自動設置，本地開發預設為 3000

