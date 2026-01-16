import type { ExtractedFrame, VideoMetadata } from '@/types';
import { calculateAspectRatio } from './formatDetection';

export async function loadVideo(file: File): Promise<{
  video: HTMLVideoElement;
  metadata: VideoMetadata;
  objectUrl: string;
}> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;

    const objectUrl = URL.createObjectURL(file);

    video.onloadedmetadata = () => {
      const metadata: VideoMetadata = {
        duration: video.duration,
        width: video.videoWidth,
        height: video.videoHeight,
        aspectRatio: calculateAspectRatio(video.videoWidth, video.videoHeight),
        aspectRatioDecimal: video.videoWidth / video.videoHeight,
      };
      resolve({ video, metadata, objectUrl });
    };

    video.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Failed to load video. The file may be corrupted or in an unsupported format.'));
    };

    video.src = objectUrl;
  });
}

export async function extractFrameAtTime(
  video: HTMLVideoElement,
  timeInSeconds: number,
  frameType: 'first' | 'last'
): Promise<ExtractedFrame> {
  return new Promise((resolve, reject) => {
    const targetTime = Math.max(0, Math.min(timeInSeconds, video.duration - 0.001));

    const handleSeeked = () => {
      video.removeEventListener('seeked', handleSeeked);

      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Failed to get canvas context');
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Failed to create image blob'));
              return;
            }

            resolve({
              blob,
              dataUrl: canvas.toDataURL('image/png'),
              width: canvas.width,
              height: canvas.height,
              timestamp: targetTime,
              type: frameType,
            });
          },
          'image/png',
          1.0
        );
      } catch (error) {
        reject(error);
      }
    };

    video.addEventListener('seeked', handleSeeked);
    video.currentTime = targetTime;
  });
}
