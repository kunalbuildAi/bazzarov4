# Stage 1: Base & Build
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies required for native builds if needed
RUN apk add --no-cache python3 make g++ git

# Copy root workspace and backend package definitions
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build Medusa application
RUN npm run build

# Stage 2: Production Runner
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=9000

RUN apk add --no-cache curl

# Copy installed node_modules and built files
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.medusa ./.medusa
COPY --from=builder /app/medusa-config.ts ./
COPY --from=builder /app/src ./src

EXPOSE 9000

# Start script running migrations then launching Medusa
CMD ["sh", "-c", "npx medusa db:migrate && npm run start"]
