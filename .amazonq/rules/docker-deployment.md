# Docker Deployment for Modern Web Apps

## Dockerfile Best Practices
```dockerfile
# Multi-stage build for production
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Vite Build Optimization
- Use Vite's production build for optimal bundling
- Enable gzip compression in nginx
- Serve static assets with proper caching headers
- Use CDN for TensorFlow.js models when possible

## Container Optimization
- Multi-stage builds to reduce final image size
- Use Alpine Linux for smaller footprint
- Only include production build artifacts
- Configure nginx for SPA routing

## Deployment Commands
```bash
# Build production image
docker build -t skeleton-cam .

# Run with port mapping
docker run -p 80:80 skeleton-cam
```
