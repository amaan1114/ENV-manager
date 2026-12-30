# Build from the repository root: the API needs the packages/ folder too.
FROM node:24-alpine
WORKDIR /app
RUN npm install -g pnpm@11.25.0

# Download dependencies first, so code changes don't download them again.
COPY pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm fetch

COPY . .
RUN pnpm install --offline --frozen-lockfile --filter "api..."
RUN pnpm --filter "api..." build

ENV NODE_ENV=production
WORKDIR /app/apps/api
USER node
EXPOSE 4000
CMD ["node", "dist/index.js"]
