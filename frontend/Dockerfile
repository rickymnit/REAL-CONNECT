FROM node:18-alpine

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Install dependencies (cached unless package files change)
COPY package*.json ./
RUN npm ci

# Build the production site
COPY . .
RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000

# Railway (and most hosts) provide $PORT; fall back to 3000 locally
CMD ["sh", "-c", "npx next start -p ${PORT:-3000}"]
