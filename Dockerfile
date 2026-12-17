# Build stage
FROM node:20-alpine AS builder

WORKDIR /app/my-app

# Copy package files
COPY my-app/package*.json ./

# Install dependencies
RUN npm ci

# Copy application code
COPY my-app . .

# Build the application
RUN npm run build


# Production stage
FROM node:20-alpine

WORKDIR /app/my-app

# Install serve to run the production build
RUN npm install -g serve

# Copy built application from builder
COPY --from=builder /app/my-app/dist ./dist
COPY --from=builder /app/my-app/package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Expose port
EXPOSE 3000

# Start the application
CMD ["serve", "-s", "dist", "-l", "3000"]
