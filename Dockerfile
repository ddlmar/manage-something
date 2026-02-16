FROM oven/bun:latest

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

ENV APP_PORT=${APP_PORT}
EXPOSE ${APP_PORT}

CMD ["bun", "run", "src/index.ts"]
