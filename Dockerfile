# ==========================
# Stage 1: Build React app
# ==========================
FROM node:latest AS build

# 設定工作目錄
WORKDIR /app

# 先複製 package.json 與 lock file 安裝依賴
COPY package.json package-lock.json* ./
RUN npm install

# 複製其餘專案檔案
COPY . .

# 執行 React build
RUN npm run build

# ==========================
# Stage 2: Serve with nginx
# ==========================
FROM nginx:alpine

# 複製 React build 結果
COPY --from=build /app/build /usr/share/nginx/html/

# 複製自訂 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 複製到temp
COPY --from=build /app/build/index.html /etc/nginx/temp/index.html

# 啟動時替換 env 並啟動 nginx
CMD envsubst '$ENV $API_BASE_URL $SENTRY_DSN' \
  < /etc/nginx/temp/index.html \
  > /usr/share/nginx/html/index.html \
  && nginx -g 'daemon off;'