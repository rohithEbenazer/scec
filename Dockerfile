# Production Multi-Stage Dockerfile
FROM node:20-alpine AS base
WORKDIR /app

# Step 1: Install dependencies
COPY server/package*.json ./server/
COPY client/package*.json ./client/
RUN cd server && npm ci --production
RUN cd client && npm ci

# Step 2: Build client assets
COPY client ./client
RUN cd client && npm run build

# Step 3: Production Server Image
COPY server ./server

EXPOSE 5000
ENV NODE_ENV=production
ENV PORT=5000

CMD ["node", "server/index.js"]
