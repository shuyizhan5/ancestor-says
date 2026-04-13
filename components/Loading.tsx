'use client';

import { brandCopy } from '@/lib/constants';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="flex gap-2 mb-6">
        <span className="text-2xl animate-pulse-soft" style={{ animationDelay: '0s' }}>🌙</span>
        <span className="text-2xl animate-pulse-soft" style={{ animationDelay: '0.3s' }}>🍃</span>
        <span className="text-2xl animate-pulse-soft" style={{ animationDelay: '0.6s' }}>🪶</span>
      </div>
      <p className="text-gray-500 text-base">{brandCopy.loadingText}</p>
      <p className="text-gray-400 text-sm mt-1">正在穿越千年为你解答...</p>
    </div>
  );
}
