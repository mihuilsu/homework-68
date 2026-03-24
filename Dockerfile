# ─────────────────────────────────────────────────────────────────────────────
# Stage: production image
# Base: Official Node.js LTS image (Alpine for a smaller footprint)
# ─────────────────────────────────────────────────────────────────────────────
FROM node:lts-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy dependency manifests first to leverage Docker layer caching.
# Dependencies are only reinstalled when package*.json files change.
COPY package*.json ./

# Install production dependencies only
RUN npm install --omit=dev

# Copy the rest of the application source code
COPY . .

# Inform Docker (and readers) that the app listens on port 3000
EXPOSE 3000

# Set sensible defaults for the Node.js runtime
ENV NODE_ENV=production

# Start the application
CMD ["node", "src/server.js"]
