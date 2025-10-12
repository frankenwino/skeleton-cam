# Vite 5.x Optimization for TensorFlow.js 4.22.0

## Build Configuration
```typescript
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    include: [
      '@tensorflow/tfjs@4.22.0',
      '@tensorflow/tfjs-backend-webgl',
      '@tensorflow-models/pose-detection'
    ]
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          tensorflow: ['@tensorflow/tfjs', '@tensorflow/tfjs-backend-webgl'],
          pose: ['@tensorflow-models/pose-detection']
        }
      }
    }
  }
});
```

## Development Features
- Hot Module Replacement (HMR) for fast development
- TypeScript support with strict mode
- Automatic dependency pre-bundling
- Fast cold start with esbuild

## Production Optimization
- Tree shaking for smaller bundles
- Code splitting for TensorFlow.js models
- Asset optimization and compression
- Modern ES modules output

## Performance Tips
- Use dynamic imports for TensorFlow.js models
- Enable WebGL backend pre-loading
- Optimize chunk sizes for better caching
- Use Vite's built-in TypeScript support
