'use client';

import type { ExtractedFrame } from '@/types';
import Image from 'next/image';

interface FramePreviewProps {
  firstFrame: ExtractedFrame;
  lastFrame: ExtractedFrame;
}

export function FramePreview({ firstFrame, lastFrame }: FramePreviewProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-600 text-center">First Frame</p>
        <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={firstFrame.dataUrl}
            alt="First frame"
            fill
            className="object-contain"
            unoptimized
          />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-600 text-center">Last Frame</p>
        <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={lastFrame.dataUrl}
            alt="Last frame"
            fill
            className="object-contain"
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
