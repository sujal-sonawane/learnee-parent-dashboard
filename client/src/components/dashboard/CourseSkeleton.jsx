import React from 'react';

export default function CourseSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-subtle flex flex-col h-[390px] animate-pulse"
        >
          {/* Image skeleton */}
          <div className="h-44 bg-slate-200 w-full relative">
            <div className="absolute top-3 left-3 w-20 h-5 bg-slate-300 rounded-full" />
            <div className="absolute top-3 right-3 w-16 h-5 bg-slate-300 rounded-full" />
          </div>

          {/* Content skeleton */}
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              {/* Rating & duration bar */}
              <div className="flex justify-between items-center">
                <div className="w-12 h-5 bg-slate-200 rounded-md" />
                <div className="w-24 h-4 bg-slate-200 rounded" />
              </div>

              {/* Title */}
              <div className="w-4/5 h-5 bg-slate-300 rounded" />

              {/* Description */}
              <div className="space-y-1.5 pt-1">
                <div className="w-full h-3 bg-slate-200 rounded" />
                <div className="w-2/3 h-3 bg-slate-200 rounded" />
              </div>
            </div>

            {/* Bottom info & buttons */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="flex justify-between items-center">
                <div className="w-24 h-4 bg-slate-200 rounded" />
                <div className="w-16 h-5 bg-slate-300 rounded" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="h-9 bg-slate-200 rounded-xl" />
                <div className="h-9 bg-slate-300 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
