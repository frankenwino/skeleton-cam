# Pose Detection Best Practices

## TensorFlow.js 4.22.0 Configuration
```typescript
import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import * as poseDetection from '@tensorflow-models/pose-detection';

// Enable WebGL backend for performance
await tf.setBackend('webgl');

// MoveNet for real-time performance
const model = poseDetection.SupportedModels.MoveNet;
const detector = await poseDetection.createDetector(model, {
  modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING
});
```

## Performance Guidelines
- Target 60fps for smooth real-time experience
- Use requestAnimationFrame for rendering loops
- Implement confidence thresholds (>0.3) for reliable keypoints
- Batch canvas operations for efficiency

## Modern Implementation Patterns
```typescript
// Efficient detection loop
const detectPoses = async (video: HTMLVideoElement) => {
  const poses = await detector.estimatePoses(video);
  return poses.filter(pose => pose.score > 0.5);
};

// Smooth rendering with interpolation
const renderSkeleton = (poses: Pose[], ctx: CanvasRenderingContext2D) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  poses.forEach(pose => drawSkeleton(pose, ctx));
};
```

## Browser Optimization
- WebGL backend for TensorFlow.js acceleration
- OffscreenCanvas for non-blocking rendering
- ResizeObserver for responsive canvas
- Modern async/await patterns
