'use client';

import { useState, useCallback, useRef } from 'react';
import { loadVideo, extractFrameAtTime } from '@/lib/videoProcessor';
import { downloadFrames } from '@/lib/downloadUtils';
import { isVideoFormatSupported } from '@/lib/formatDetection';
import type { ProcessingState, ExtractionResult } from '@/types';

export function useVideoFrameExtractor() {
  const [state, setState] = useState<ProcessingState>({
    status: 'idle',
    progress: 0,
    message: '',
  });

  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const objectUrlRef = useRef<string | null>(null);

  const cleanup = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  const processVideo = useCallback(
    async (file: File) => {
      cleanup();
      setResult(null);
      setFileName(file.name);

      if (!isVideoFormatSupported(file)) {
        setState({
          status: 'error',
          progress: 0,
          message: 'Unsupported video format',
          error: 'Please upload an MP4, WebM, OGG, or MOV file.',
        });
        return;
      }

      try {
        setState({
          status: 'loading',
          progress: 20,
          message: 'Loading video...',
        });

        const { video, metadata, objectUrl } = await loadVideo(file);
        objectUrlRef.current = objectUrl;

        setState({
          status: 'extracting',
          progress: 40,
          message: 'Extracting first frame...',
        });

        const firstFrame = await extractFrameAtTime(video, 0, 'first');

        setState({
          status: 'extracting',
          progress: 70,
          message: 'Extracting last frame...',
        });

        const lastFrameTime = Math.max(0, metadata.duration - 0.1);
        const lastFrame = await extractFrameAtTime(video, lastFrameTime, 'last');

        setState({
          status: 'complete',
          progress: 90,
          message: 'Starting downloads...',
        });

        const extractionResult: ExtractionResult = {
          firstFrame,
          lastFrame,
          metadata,
        };

        setResult(extractionResult);
        downloadFrames(firstFrame, lastFrame, file.name);

        setState({
          status: 'complete',
          progress: 100,
          message: `Done! Extracted frames at ${metadata.width}x${metadata.height} (${metadata.aspectRatio})`,
        });
      } catch (error) {
        setState({
          status: 'error',
          progress: 0,
          message: 'Processing failed',
          error: error instanceof Error ? error.message : 'Unknown error occurred',
        });
      }
    },
    [cleanup]
  );

  const reset = useCallback(() => {
    cleanup();
    setResult(null);
    setFileName('');
    setState({
      status: 'idle',
      progress: 0,
      message: '',
    });
  }, [cleanup]);

  const redownload = useCallback(() => {
    if (result && fileName) {
      downloadFrames(result.firstFrame, result.lastFrame, fileName);
    }
  }, [result, fileName]);

  return {
    state,
    result,
    processVideo,
    reset,
    redownload,
  };
}
