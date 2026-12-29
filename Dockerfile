FROM node:22-alpine

WORKDIR /app
COPY package.json ./
COPY bin ./bin

RUN chmod +x ./bin/wandesk-mcp.mjs

ENTRYPOINT ["node", "/app/bin/wandesk-mcp.mjs"]
