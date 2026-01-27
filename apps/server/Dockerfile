FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /usr/src/app

FROM base AS builder

COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter server run build
RUN pnpm --filter server --prod deploy /prod/server

FROM base AS runner
WORKDIR /usr/src/app


COPY --from=builder /prod/server ./
EXPOSE 3000
EXPOSE 3002

CMD  ["node", "dist/main.js"]