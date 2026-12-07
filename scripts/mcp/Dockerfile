FROM node:22-alpine
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund

COPY serve.mjs http.mjs practices.mjs catalog.mjs tools.mjs snapshots.mjs verify-http.mjs ./

USER node
ENV PORT=4319 HOST=0.0.0.0 DATA_DIR=/data
EXPOSE 4319
CMD ["node", "serve.mjs"]
