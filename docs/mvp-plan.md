# Minimal MVP Implementation Plan

## 1. Project Setup
- Initialize Vite + TypeScript project
- Install TensorFlow.js 4.22.0 and pose-detection model
- Configure basic HTML structure

## 2. Core Files (4 files total)
- `index.html` - Basic HTML with video and canvas elements
- `main.ts` - TensorFlow.js setup and pose detection loop
- `skeleton.ts` - Canvas drawing functions for skeleton overlay
- `package.json` - Dependencies and scripts

## 3. Essential Features Only
- Webcam video stream
- Real-time pose detection with MoveNet Lightning
- Basic stick figure skeleton overlay on canvas
- 30fps target (reduced from 60fps for simplicity)

## 4. Minimal Dependencies
```json
{
  "@tensorflow/tfjs": "^4.22.0",
  "@tensorflow/tfjs-backend-webgl": "^4.22.0", 
  "@tensorflow-models/pose-detection": "^2.1.3",
  "vite": "^5.4.0",
  "typescript": "^5.6.0"
}
```

## 5. No Advanced Features
- No UI controls
- No error handling beyond basic camera access
- No pose interpolation
- No styling beyond basic positioning
- No confidence thresholds
- No performance metrics

**Total implementation: ~100 lines of code across 4 files**
