const POSE_CONNECTIONS = [
  [5, 6], [5, 7], [7, 9], [6, 8], [8, 10], // arms
  [5, 11], [6, 12], [11, 12], // torso
  [11, 13], [13, 15], [12, 14], [14, 16] // legs
];

export function drawSkeleton(poses: any[], ctx: CanvasRenderingContext2D) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  
  if (!poses.length) return;
  
  const pose = poses[0];
  ctx.strokeStyle = '#00ff00';
  ctx.lineWidth = 2;
  
  // Draw connections
  ctx.beginPath();
  POSE_CONNECTIONS.forEach(([start, end]) => {
    const startPoint = pose.keypoints[start];
    const endPoint = pose.keypoints[end];
    
    if (startPoint.score > 0.3 && endPoint.score > 0.3) {
      ctx.moveTo(startPoint.x, startPoint.y);
      ctx.lineTo(endPoint.x, endPoint.y);
    }
  });
  ctx.stroke();
  
  // Draw keypoints
  ctx.fillStyle = '#ff0000';
  pose.keypoints.forEach((keypoint: any) => {
    if (keypoint.score > 0.3) {
      ctx.beginPath();
      ctx.arc(keypoint.x, keypoint.y, 3, 0, 2 * Math.PI);
      ctx.fill();
    }
  });
}
