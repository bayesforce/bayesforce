FROM node:24.16.0-alpine AS development

WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
EXPOSE 5173
CMD ["pnpm", "dev", "--host", "0.0.0.0", "--port", "5173"]

FROM development AS build
RUN pnpm build

FROM nginx:1.29-alpine AS production
COPY --from=build /app/build/ /usr/share/nginx/html/
EXPOSE 80
