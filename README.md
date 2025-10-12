# Skeleton Cam

Real-time pose detection and skeleton visualization using TensorFlow.js and modern web technologies.

## Table of Contents

- [Features](#features)
- [Quick Start](#quick-start)
  - [Docker (Recommended)](#docker-recommended)
  - [Development](#development)
- [Usage](#usage)
- [Requirements](#requirements)
- [Cross-Platform Support](#cross-platform-support)
- [Technology Stack](#technology-stack)
- [Browser Requirements](#browser-requirements)
- [Performance](#performance)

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
docker run --rm -p 3000:80 skeleton-cam

# Open http://localhost:3000
```

### Development

```bash
npm install
npm run dev
```

## Usage

1. Allow camera permissions when prompted
2. Position yourself in front of the camera
3. Green skeleton overlay will appear on detected poses
4. Red dots show detected keypoints

## Requirements

- Modern browser with WebRTC support
- Camera permissions required
- **HTTPS required for camera access** (except localhost)
- WebGL support recommended

## Troubleshooting

- **Black screen**: Check browser console for camera permission errors
- **Camera access denied**: Use `https://` or run on `localhost`
- **No skeleton overlay**: Ensure you're visible in the camera frame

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
