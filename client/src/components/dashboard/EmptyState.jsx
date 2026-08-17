import React from 'react';
import { SearchX, RotateCcw, Sparkles } from 'lucide-react';

export default function EmptyState({ onReset, hasFilters = true }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center shadow-subtle my-6 max-w-lg mx-auto">
      {/* Visual icon container */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-brand-50 border border-brand-100 rounded-3xl flex items-center justify-center mx-auto text-brand-600 mb-5 shadow-inner">
        <SearchX className="w-8 h-8 sm:w-10 sm:h-10" />
      </div>

      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
        No courses found
      </h3>

      <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed mb-6">
        We couldn't find any courses matching your selected search query or combination of filters. Try broadening your criteria.
      </p>

      {hasFilters && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-brand-500/20 hover:shadow-lg transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
