# Docker Setup for Ace Group Website

This project includes Docker configuration for easy containerized development and deployment.

## Quick Start

### Production Build
Build and run the production version:

```bash
docker-compose up --build
```

The website will be available at `http://localhost:3000`

### Development with Hot Reload
Run the development server with live reload:

```bash
docker-compose --profile dev up --build ace-group-dev
```

The development server will be available at `http://localhost:5173`

## What's Included

- **Dockerfile**: Multi-stage build for optimized production images
  - Stage 1 (Builder): Installs dependencies and builds the application
  - Stage 2 (Production): Serves the built application with minimal footprint

- **docker-compose.yml**: Two services:
  - `ace-group-website`: Production server on port 3000
  - `ace-group-dev`: Development server on port 5173 (requires `--profile dev` flag)

## Key Features

✅ No need to install Node.js or npm locally
✅ Consistent environment across machines
✅ Hot reload enabled in development mode
✅ Optimized production builds with minimal image size
✅ Easy deployment to Docker registries

## Commands

### Build Production Image
```bash
docker build -t ace-group-website .
```

### Run Production Container
```bash
docker run -p 3000:3000 ace-group-website
```

### Stop All Containers
```bash
docker-compose down
```

### View Container Logs
```bash
docker-compose logs -f
```

## Dockerfile Details

The production Dockerfile uses a two-stage build strategy:
1. First stage builds the app with all dev dependencies
2. Second stage copies only the built assets and production dependencies

This results in a smaller, more secure production image (~500MB vs ~1GB).

## Environment Variables

You can pass environment variables to containers:

```bash
docker-compose -e NODE_ENV=production up
```

## Port Mapping

- Production: `3000` (host) → `3000` (container)
- Development: `5173` (host) → `5173` (container)

## Troubleshooting

**Port already in use?**
```bash
docker-compose down  # Stop existing containers
docker-compose up --build
```

**Clear Docker cache:**
```bash
docker-compose down -v
docker system prune -a
docker-compose up --build
```

**View detailed logs:**
```bash
docker-compose logs -f ace-group-website
```

## For CI/CD Integration

To use this in a CI/CD pipeline:

```bash
# Build the image
docker build -t ace-group-website:latest .

# Run tests or checks
docker run ace-group-website:latest npm run lint

# Push to registry
docker push your-registry/ace-group-website:latest
```
