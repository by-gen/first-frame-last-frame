const COMMON_RATIOS = [
  { name: '16:9', value: 16 / 9 },
  { name: '4:3', value: 4 / 3 },
  { name: '21:9', value: 21 / 9 },
  { name: '1:1', value: 1 },
  { name: '9:16', value: 9 / 16 },
  { name: '3:4', value: 3 / 4 },
  { name: '2.39:1', value: 2.39 },
];

function greatestCommonDivisor(a: number, b: number): number {
  return b === 0 ? a : greatestCommonDivisor(b, a % b);
}

export function calculateAspectRatio(width: number, height: number): string {
  const ratio = width / height;
  const tolerance = 0.02;

  for (const common of COMMON_RATIOS) {
    if (Math.abs(ratio - common.value) < tolerance) {
      return common.name;
    }
  }

  const gcd = greatestCommonDivisor(width, height);
  const simplifiedWidth = width / gcd;
  const simplifiedHeight = height / gcd;

  if (simplifiedWidth > 100 || simplifiedHeight > 100) {
    return `${ratio.toFixed(2)}:1`;
  }

  return `${simplifiedWidth}:${simplifiedHeight}`;
}

export const SUPPORTED_VIDEO_FORMATS = [
  'video/mp4',
  'video/webm',
  'video/ogg',
  'video/quicktime',
  'video/x-msvideo',
];

export const SUPPORTED_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov', '.avi'];

export function isVideoFormatSupported(file: File): boolean {
  if (SUPPORTED_VIDEO_FORMATS.includes(file.type)) {
    return true;
  }

  const extension = '.' + file.name.split('.').pop()?.toLowerCase();
  return SUPPORTED_EXTENSIONS.includes(extension);
}
