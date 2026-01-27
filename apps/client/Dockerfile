FROM node:20-alpine AS builder

RUN corepack enable

WORKDIR /usr/src/app
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter client run build
FROM nginx:alpine


RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /usr/src/app/apps/client/dist/web/browser /usr/share/nginx/html
COPY apps/client/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
