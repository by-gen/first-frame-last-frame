'use client';

import type { ProcessingState } from '@/types';

interface ProcessingStatusProps {
  state: ProcessingState;
}

export function ProcessingStatus({ state }: ProcessingStatusProps) {
  return (
    <div className="text-center py-8">
      <div className="text-4xl mb-4 animate-pulse">⏳</div>
      <p className="text-lg font-medium text-gray-700 mb-4">{state.message}</p>
      <div className="w-full bg-gray-200 rounded-full h-2.5 max-w-md mx-auto">
        <div
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${state.progress}%` }}
        />
      </div>
      <p className="text-sm text-gray-500 mt-2">{state.progress}%</p>
    </div>
  );
}
