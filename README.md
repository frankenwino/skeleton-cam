# Skeleton Cam

Real-time pose detection and skeleton visualization using TensorFlow.js and modern web technologies.

## Features

- Real-time pose detection with TensorFlow.js
- Anatomically correct skeleton overlay
- Cross-platform Docker deployment
- Modern TypeScript + Vite development
- 60fps performance optimization

## Quick Start

### Docker (Recommended)

```bash
# Build and run
docker build -t skeleton-cam .
docker run -p 3000:3000 skeleton-cam

# Open http://localhost:3000
```

### Development

```bash
npm install
npm run dev
```

## Cross-Platform Support

Docker ensures consistent behavior across:
- macOS (Intel/Apple Silicon)
- Windows (WSL2/Docker Desktop)
- Linux (x64/ARM64)

## Technology Stack

- **TensorFlow.js 4.22.0** - Pose detection
- **Vite 5.x** - Build tool
- **TypeScript 5.x** - Type safety
- **Canvas 2D** - Skeleton rendering

## Browser Requirements

- Modern browser with WebRTC support
- Camera permissions required
- WebGL support recommended

## Performance

- Target: 60fps skeleton rendering
- Optimized for real-time webcam processing
- Efficient Canvas 2D operations
