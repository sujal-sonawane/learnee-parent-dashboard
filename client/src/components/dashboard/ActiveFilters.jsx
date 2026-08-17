import React from 'react';
import { X, RotateCcw } from 'lucide-react';

export default function ActiveFilters({ filters, search, onRemoveFilter, onClearAll }) {
  const chips = [];

  if (search && search.trim()) {
    chips.push({
      key: 'search',
      label: `Search: "${search}"`,
      onRemove: () => onRemoveFilter('search')
    });
  }

  if (filters.grade) {
    chips.push({
      key: 'grade',
      label: `Grade: ${filters.grade}`,
      onRemove: () => onRemoveFilter('grade')
    });
  }

  if (filters.subject) {
    chips.push({
      key: 'subject',
      label: `Subject: ${filters.subject}`,
      onRemove: () => onRemoveFilter('subject')
    });
  }

  if (filters.minPrice) {
    chips.push({
      key: 'minPrice',
      label: `Min: ₹${filters.minPrice}`,
      onRemove: () => onRemoveFilter('minPrice')
    });
  }

  if (filters.maxPrice) {
    chips.push({
      key: 'maxPrice',
      label: `Max: ₹${filters.maxPrice}`,
      onRemove: () => onRemoveFilter('maxPrice')
    });
  }

  if (filters.rating) {
    chips.push({
      key: 'rating',
      label: `Rating: ${filters.rating}+ ⭐`,
      onRemove: () => onRemoveFilter('rating')
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mb-6 pt-2">
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
        Active Filters:
      </span>

      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-800 shadow-2xs group"
        >
          <span>{chip.label}</span>
          <button
            type="button"
            onClick={chip.onRemove}
            aria-label={`Remove filter ${chip.label}`}
            className="p-0.5 rounded-full hover:bg-brand-200/80 text-brand-600 hover:text-brand-900 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onClearAll}
        className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:underline ml-1 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" />
        <span>Clear All</span>
      </button>
    </div>
  );
}
