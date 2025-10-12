# React TypeScript Webcam Patterns

## Component Architecture
- Use custom hooks with proper TypeScript types
- Separate video capture from pose detection with interfaces
- Create reusable skeleton overlay components with typed props
- Implement error boundaries for camera failures

## TypeScript Interfaces
```typescript
interface PoseKeypoint {
  x: number;
  y: number;
  confidence: number;
}

interface DetectedPose {
  keypoints: PoseKeypoint[];
  confidence: number;
}

interface WebcamHookReturn {
  videoRef: RefObject<HTMLVideoElement>;
  stream: MediaStream | null;
  isLoading: boolean;
  error: string | null;
}
```

## State Management
- Use useRef with proper generic types for video elements and canvas
- Manage camera permissions with useState<boolean>
- Handle loading states during initialization
- Store pose data in optimized typed state structure

## Performance Patterns
```typescript
// Use useCallback with proper typing
const onPoseDetected = useCallback((poses: DetectedPose[]) => {
  // Process poses with type safety
}, []);

// Cleanup resources in useEffect
useEffect(() => {
  return () => {
    stream?.getTracks().forEach(track => track.stop());
  };
}, [stream]);
```

## Error Handling
- Graceful camera permission denials with typed error states
- Fallback UI when pose detection fails
- Network error handling for model loading
- Device compatibility checks with proper error types
