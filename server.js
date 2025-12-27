const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const TARGET_URL = 'https://ntubadb.zeabur.app';

// 處理所有路徑，保留原始路徑和查詢參數
app.get('*', (req, res) => {
  const path = req.path;
  const queryString = req.url.includes('?') ? req.url.substring(req.url.indexOf('?')) : '';
  const redirectUrl = `${TARGET_URL}${path}${queryString}`;
  
  // 使用 301 永久重定向（SEO 友好）
  res.redirect(301, redirectUrl);
});

app.listen(PORT, () => {
  console.log(`重定向服務運行在端口 ${PORT}`);
});

