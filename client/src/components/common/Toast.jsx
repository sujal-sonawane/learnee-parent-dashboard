import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ id, message, type = 'success', onClose }) {
  const isSuccess = type === 'success';
  const isError = type === 'error';

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md transition-all duration-300 ${
        isSuccess
          ? 'bg-emerald-50/95 border-emerald-200 text-emerald-900 shadow-emerald-500/10'
          : isError
          ? 'bg-rose-50/95 border-rose-200 text-rose-900 shadow-rose-500/10'
          : 'bg-indigo-50/95 border-indigo-200 text-indigo-900 shadow-indigo-500/10'
      }`}
    >
      <div className="shrink-0 mt-0.5">
        {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
        {isError && <AlertCircle className="w-5 h-5 text-rose-600" />}
        {!isSuccess && !isError && <Info className="w-5 h-5 text-indigo-600" />}
      </div>

      <div className="flex-1 text-sm font-medium leading-snug">
        {message}
      </div>

      <button
        onClick={onClose}
        aria-label="Close notification"
        className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded-lg hover:bg-black/5"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
