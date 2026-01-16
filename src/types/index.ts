export interface ExtractedFrame {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  timestamp: number;
  type: 'first' | 'last';
}

export interface VideoMetadata {
  duration: number;
  width: number;
  height: number;
  aspectRatio: string;
  aspectRatioDecimal: number;
}

export interface ProcessingState {
  status: 'idle' | 'loading' | 'extracting' | 'complete' | 'error';
  progress: number;
  message: string;
  error?: string;
}

export interface ExtractionResult {
  firstFrame: ExtractedFrame;
  lastFrame: ExtractedFrame;
  metadata: VideoMetadata;
}
