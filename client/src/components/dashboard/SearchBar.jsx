import React, { useRef, useEffect } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onClear,
  onToggleMobileFilters,
  activeFilterCount = 0
}) {
  const inputRef = useRef(null);

  // Keyboard shortcut: Press '/' to focus search input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="relative flex-1 group">
        {/* Search Icon */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-600 transition-colors">
          <Search className="w-5 h-5" />
        </div>

        {/* Search Input */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search courses by name or subject (e.g. Mathematics, Python, Science)..."
          className="w-full pl-11 pr-20 py-3.5 sm:py-4 text-sm sm:text-base bg-white border border-slate-200 rounded-2xl shadow-sm placeholder:text-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
        />

        {/* Action Controls */}
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center gap-1.5">
          {value && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search input"
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <div className="hidden sm:flex items-center text-[11px] font-semibold text-slate-400 bg-slate-100 border border-slate-200 px-2 py-1 rounded-md">
            /
          </div>
        </div>
      </div>

      {/* Mobile Filter Toggle Button */}
      {onToggleMobileFilters && (
        <button
          type="button"
          onClick={onToggleMobileFilters}
          className="lg:hidden flex items-center gap-2 px-4 py-3.5 sm:py-4 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-700 font-semibold text-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        >
          <SlidersHorizontal className="w-4 h-4 text-brand-600" />
          <span className="hidden xs:inline">Filters</span>
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
