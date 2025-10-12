import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import * as poseDetection from '@tensorflow-models/pose-detection';
import { drawSkeleton } from './skeleton';

async function main() {
  try {
    // Setup TensorFlow.js
    await tf.setBackend('webgl');
    
    // Use PoseNet - reliable and bundled
    console.log('Loading PoseNet model...');
    const detector = await poseDetection.createDetector(
      poseDetection.SupportedModels.PoseNet,
      {
        quantBytes: 2,
        architecture: 'MobileNetV1',
        outputStride: 16,
        inputResolution: { width: 640, height: 480 },
        multiplier: 0.75
      }
    );
    console.log('PoseNet loaded successfully');
    
    // Get video stream
    const video = document.getElementById('video') as HTMLVideoElement;
    const canvas = document.getElementById('canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d')!;
    
    console.log('Requesting camera access...');
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    console.log('Camera access granted');
    
    // Detection loop
    async function detect() {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        const poses = await detector.estimatePoses(video);
        drawSkeleton(poses, ctx);
      }
      requestAnimationFrame(detect);
    }
    
    video.onloadedmetadata = () => {
      console.log('Video loaded, starting detection');
      detect();
    };
    
  } catch (error) {
    console.error('Error:', error);
    document.body.innerHTML = `<h1>Error: ${error.message}</h1><p>Check console for details.</p>`;
  }
}

main();
