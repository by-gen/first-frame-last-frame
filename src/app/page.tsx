'use client';

import { VideoUploader } from '@/components/VideoUploader';
import { ProcessingStatus } from '@/components/ProcessingStatus';
import { FramePreview } from '@/components/FramePreview';
import { useVideoFrameExtractor } from '@/hooks/useVideoFrameExtractor';

export default function Home() {
  const { state, result, processVideo, reset, redownload } = useVideoFrameExtractor();

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            First Frame, Last Frame
          </h1>
          <p className="text-gray-600 mt-2">
            Extract the first and last frames from any video
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          {state.status === 'idle' && (
            <VideoUploader onFileSelected={processVideo} />
          )}

          {(state.status === 'loading' || state.status === 'extracting') && (
            <ProcessingStatus state={state} />
          )}

          {state.status === 'complete' && result && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-green-500 text-4xl mb-2">✓</div>
                <h2 className="text-xl font-semibold">Frames Extracted!</h2>
                <p className="text-gray-600 mt-1">
                  {result.metadata.width} x {result.metadata.height} ({result.metadata.aspectRatio})
                </p>
              </div>

              <FramePreview
                firstFrame={result.firstFrame}
                lastFrame={result.lastFrame}
              />

              <div className="flex gap-4 justify-center">
                <button
                  onClick={redownload}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Re-download Frames
                </button>
                <button
                  onClick={reset}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Upload Another
                </button>
              </div>
            </div>
          )}

          {state.status === 'error' && (
            <div className="text-center py-8">
              <div className="text-red-500 text-4xl mb-2">⚠</div>
              <h2 className="text-xl font-semibold text-red-600">
                {state.message}
              </h2>
              <p className="text-gray-600 mt-1">{state.error}</p>
              <button
                onClick={reset}
                className="mt-4 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-8">
          All processing happens in your browser. No files are uploaded to any server.
        </p>
      </div>
    </main>
  );
}
