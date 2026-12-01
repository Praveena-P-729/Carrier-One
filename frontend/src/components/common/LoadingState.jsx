import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingState = ({
  message = 'Loading data...',
  rows = 3,
  type = 'spinner', // 'spinner' | 'skeleton'
  className = '',
}) => {
  if (type === 'skeleton') {
    return (
      <div className={`space-y-3 ${className}`}>
        {Array.from({ length: rows }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-[12px] border border-[#E7E5DF] bg-white p-5 shadow-[0_1px_3px_rgba(36,52,71,0.02)] animate-pulse space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-[#E7E5DF]/60" />
              <div className="flex-1 space-y-1.5">
                <div className="h-4 w-1/3 bg-[#E7E5DF]/70 rounded-[4px]" />
                <div className="h-3 w-1/4 bg-[#E7E5DF]/50 rounded-[4px]" />
              </div>
            </div>
            <div className="h-3 w-full bg-[#E7E5DF]/40 rounded-[4px]" />
            <div className="flex gap-2 pt-1">
              <div className="h-6 w-16 bg-[#E7E5DF]/40 rounded-[6px]" />
              <div className="h-6 w-20 bg-[#E7E5DF]/40 rounded-[6px]" />
              <div className="h-6 w-24 bg-[#E7E5DF]/40 rounded-[6px]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`rounded-[12px] border border-[#E7E5DF] bg-white p-10 text-center shadow-[0_1px_3px_rgba(36,52,71,0.02)] flex flex-col items-center justify-center ${className}`}
    >
      <Loader2 className="w-6 h-6 animate-spin text-[#39796F] mb-3" />
      <p className="text-xs font-semibold text-[#243447]">{message}</p>
      <span className="text-[11px] text-[#737B83] mt-0.5">Please wait while we sync with the server</span>
    </div>
  );
};

export default LoadingState;
