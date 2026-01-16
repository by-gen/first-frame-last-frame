import type { ExtractedFrame } from '@/types';

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 100);
}

export function generateFilename(
  originalName: string,
  frameType: 'first' | 'last',
  extension: string = 'png'
): string {
  const baseName = originalName.replace(/\.[^.]+$/, '');
  const sanitized = baseName.replace(/[^a-zA-Z0-9-_]/g, '_');

  return `${sanitized}_${frameType}_frame.${extension}`;
}

export function downloadFrames(
  firstFrame: ExtractedFrame,
  lastFrame: ExtractedFrame,
  originalFilename: string
): void {
  downloadBlob(firstFrame.blob, generateFilename(originalFilename, 'first'));

  setTimeout(() => {
    downloadBlob(lastFrame.blob, generateFilename(originalFilename, 'last'));
  }, 100);
}
