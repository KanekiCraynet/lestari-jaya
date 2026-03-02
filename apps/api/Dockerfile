# ── PT Lestari Jaya Bangsa — API Dockerfile ───────────────────────────────────
# Multi-stage build for NestJS + Fastify in pnpm monorepo
# Build context: repository root (/)
# ──────────────────────────────────────────────────────────────────────────────

# ── Stage 1: Base ─────────────────────────────────────────────────────────────
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@10.26.1 --activate
WORKDIR /app

# ── Stage 2: Install dependencies ────────────────────────────────────────────
FROM base AS deps

# Copy workspace config files first (better Docker cache)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copy only package.json from needed workspaces
COPY apps/api/package.json apps/api/
COPY packages/types/package.json packages/types/
COPY packages/config/package.json packages/config/

# Install all dependencies (dev included — needed for build)
RUN pnpm install --frozen-lockfile

# ── Stage 3: Build ────────────────────────────────────────────────────────────
FROM deps AS build

# Copy source code for API and its workspace dependencies
COPY apps/api/ apps/api/
COPY packages/types/ packages/types/
COPY packages/config/ packages/config/

# Generate Prisma client
RUN pnpm --filter @ljb/api exec prisma generate

# Build NestJS application
RUN pnpm --filter @ljb/api build

# Create standalone production deployment using pnpm deploy
# This bundles only production dependencies into a flat node_modules
RUN pnpm deploy --filter @ljb/api --prod /app/deploy

# Copy generated Prisma client into the deploy directory
# (pnpm deploy --prod doesn't include generated .prisma artifacts)
RUN cp -r /app/apps/api/node_modules/.prisma /app/deploy/node_modules/.prisma

# ── Stage 4: Production ──────────────────────────────────────────────────────
FROM node:22-alpine AS production

# Add non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nestjs

WORKDIR /app

# Copy standalone deployment from build stage
COPY --from=build --chown=nestjs:nodejs /app/deploy .

ENV NODE_ENV=production
EXPOSE 4000

USER nestjs

CMD ["node", "dist/main"]
