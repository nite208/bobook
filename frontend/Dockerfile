FROM node:22-alpine AS build
WORKDIR /app
COPY package.json .
RUN npm install --no-audit --no-fund
COPY src ./src

COPY <<EOF index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>BoBook</title>
    <link rel="stylesheet" href="/style.css">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/App.jsx"></script>
  </body>
</html>
EOF

COPY <<EOF style.css
@import "tailwindcss";
EOF

COPY <<EOF vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({ plugins: [react(), tailwindcss()] })
EOF

RUN npm run build

FROM busybox:1.37
COPY --from=build /app/dist /www
EXPOSE 3000
CMD ["httpd", "-f", "-p", "3000", "-h", "/www"]
