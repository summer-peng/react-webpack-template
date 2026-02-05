# 專案目標
1. 可用於新建專案的範本
2. 支援根據不同環境設定環境變數

## Local開發
npm install

nom run start

# Production mode
用 public/index.html.template 變數替換

# 建立image
docker build --no-cache -t react-webpack-template .

# 啟動帶參數
docker run -p 3000:80 -e ENV=local -e API_BASE_URL=http://test.dev.cc -e SENTRY_DSN="xxxxxxxx" react-webpack-template