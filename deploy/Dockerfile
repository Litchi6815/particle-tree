FROM node:22-alpine
WORKDIR /app
COPY server/server.mjs server/server.mjs
COPY index.html public/index.html
COPY vendor public/vendor
RUN mkdir -p /data && chown node:node /data
ENV PORT=8080 DATA_DIR=/data WEB_DIR=/app/public NODE_ENV=production
USER node
VOLUME /data
EXPOSE 8080
CMD ["node", "server/server.mjs"]
