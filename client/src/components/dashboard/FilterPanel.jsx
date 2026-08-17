import React from 'react';
import { Filter, RotateCcw, Star, Check, X, IndianRupee } from 'lucide-react';

const GRADES = [
  'All',
  'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
  'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'
];

const SUBJECTS = [
  'All',
  'Mathematics',
  'Science',
  'English',
  'Physics',
  'Chemistry',
  'Computer Science',
  'Biology',
  'Social Studies'
];

const RATINGS = [
  { label: 'All Ratings', value: '' },
  { label: '4.5+ Stars', value: '4.5' },
  { label: '4.0+ Stars', value: '4.0' },
  { label: '3.5+ Stars', value: '3.5' },
  { label: '3.0+ Stars', value: '3.0' }
];

export default function FilterPanel({
  filters,
  onChange,
  onClear,
  onApply,
  isMobile = false,
  onCloseMobile
}) {
  const handleGradeChange = (grade) => {
    onChange({ ...filters, grade: grade === 'All' ? '' : grade });
  };

  const handleSubjectChange = (subject) => {
    onChange({ ...filters, subject: subject === 'All' ? '' : subject });
  };

  const handleRatingChange = (ratingVal) => {
    onChange({ ...filters, rating: ratingVal });
  };

  const handleMinPriceChange = (e) => {
    const val = e.target.value;
    onChange({ ...filters, minPrice: val });
  };

  const handleMaxPriceChange = (e) => {
    const val = e.target.value;
    onChange({ ...filters, maxPrice: val });
  };

  const isAnyFilterActive = Boolean(
    filters.grade ||
    filters.subject ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.rating
  );

  const content = (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2 text-slate-900 font-bold">
          <Filter className="w-4 h-4 text-brand-600" />
          <span className="text-base">Filter Courses</span>
        </div>

        {isAnyFilterActive && (
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* 1. Grade Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
          Grade Level
        </label>
        <select
          value={filters.grade || 'All'}
          onChange={(e) => handleGradeChange(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 cursor-pointer"
        >
          {GRADES.map((g) => (
            <option key={g} value={g}>
              {g === 'All' ? 'All Grades (Grade 1 - 10)' : g}
            </option>
          ))}
        </select>
      </div>

      {/* 2. Subject Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
          Subject
        </label>
        <div className="flex flex-wrap gap-1.5">
          {SUBJECTS.map((sub) => {
            const isSelected = (!filters.subject && sub === 'All') || filters.subject === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => handleSubjectChange(sub)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-brand-600 text-white shadow-sm font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Price Range Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
          Price Range (₹)
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <span className="text-[10px] text-slate-500 font-medium block mb-1">Min Price</span>
            <div className="relative">
              <span className="absolute left-2.5 top-2.5 text-xs text-slate-400 font-bold">₹</span>
              <input
                type="number"
                min="0"
                step="100"
                placeholder="500"
                value={filters.minPrice || ''}
                onChange={handleMinPriceChange}
                className="w-full pl-6 pr-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <span className="text-[10px] text-slate-500 font-medium block mb-1">Max Price</span>
            <div className="relative">
              <span className="absolute left-2.5 top-2.5 text-xs text-slate-400 font-bold">₹</span>
              <input
                type="number"
                min="0"
                step="100"
                placeholder="5000"
                value={filters.maxPrice || ''}
                onChange={handleMaxPriceChange}
                className="w-full pl-6 pr-2 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
            </div>
          </div>
        </div>

        {/* Quick price presets */}
        <div className="flex items-center gap-1.5 mt-2.5">
          <button
            type="button"
            onClick={() => onChange({ ...filters, minPrice: '', maxPrice: '1500' })}
            className="text-[11px] px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md font-medium"
          >
            Under ₹1,500
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...filters, minPrice: '1500', maxPrice: '3000' })}
            className="text-[11px] px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md font-medium"
          >
            ₹1,500 - ₹3,000
          </button>
        </div>
      </div>

      {/* 4. Teacher Rating */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
          Teacher Rating
        </label>
        <div className="space-y-1.5">
          {RATINGS.map((r) => {
            const isSelected = (!filters.rating && r.value === '') || filters.rating === r.value;
            return (
              <button
                key={r.label}
                type="button"
                onClick={() => handleRatingChange(r.value)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-amber-50 text-amber-900 border border-amber-200 font-semibold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Star className={`w-3.5 h-3.5 ${r.value ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
                  <span>{r.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-amber-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Apply / Clear Buttons in Mobile or Explicit */}
      <div className="pt-4 border-t border-slate-200 space-y-2">
        {onApply && (
          <button
            type="button"
            onClick={onApply}
            className="w-full py-2.5 px-4 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-brand-500/20 transition-all text-center"
          >
            Apply Filters
          </button>
        )}
        {isAnyFilterActive && (
          <button
            type="button"
            onClick={onClear}
            className="w-full py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors text-center"
          >
            Clear All Filters
          </button>
        )}
      </div>

    </div>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex justify-end animate-fadeIn">
        <div className="w-full max-w-sm bg-white h-full overflow-y-auto shadow-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">Filters</h2>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
          </div>
          <div className="pt-6">
            <button
              type="button"
              onClick={onCloseMobile}
              className="w-full py-3 bg-brand-600 text-white font-bold rounded-xl text-sm shadow-md"
            >
              Show Results
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <aside className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm sticky top-24">
      {content}
    </aside>
  );
}
