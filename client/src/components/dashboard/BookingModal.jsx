import React, { useState } from 'react';
import { X, CheckCircle2, BookmarkPlus, AlertCircle, Sparkles } from 'lucide-react';
import { bookingService } from '../../services/bookingService';
import { useToast } from '../../context/ToastContext';
import Spinner from '../common/Spinner';

export default function BookingModal({ course, isOpen, onClose, onSuccess }) {
  const { success, error: toastError } = useToast();
  const [childName, setChildName] = useState('');
  const [childGrade, setChildGrade] = useState(course?.grade || 'Grade 6');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !course) return null;

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(course.price);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!childName.trim()) {
      setErrorMsg("Please enter your child's full name.");
      return;
    }

    if (!childGrade) {
      setErrorMsg("Please select your child's grade.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await bookingService.createBooking({
        courseId: course.id,
        childName: childName.trim(),
        childGrade,
        notes
      });

      if (res.success) {
        success(res.message || `Enrolled ${childName} in ${course.title}!`);
        if (onSuccess) onSuccess(res.booking);
        onClose();
        setChildName('');
        setNotes('');
      }
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to submit booking. Please try again.';
      setErrorMsg(message);
      toastError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-800 to-indigo-900 p-6 text-white relative">
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-semibold text-white">
              Direct Course Enrollment
            </span>
          </div>
          <h2 className="text-xl font-black text-white leading-snug">
            Enroll in {course.title}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Instructor: {course.teacher_name} • {course.grade} • {formattedPrice}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Child Full Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Child's Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              placeholder="e.g. Aarav Sharma"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>

          {/* Child Grade */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Child's Current Grade <span className="text-rose-500">*</span>
            </label>
            <select
              value={childGrade}
              onChange={(e) => setChildGrade(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 cursor-pointer"
            >
              {Array.from({ length: 10 }).map((_, i) => {
                const gradeLabel = `Grade ${i + 1}`;
                return (
                  <option key={gradeLabel} value={gradeLabel}>
                    {gradeLabel} {course.grade === gradeLabel ? '(Recommended for course)' : ''}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Learning Notes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Special Learning Goals or Notes (Optional)
            </label>
            <textarea
              rows="3"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Needs extra practice in problem solving, prefers weekend evening batches..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 resize-none"
            />
          </div>

          {/* Booking Guarantee Box */}
          <div className="p-3 bg-brand-50/60 rounded-xl border border-brand-100 flex items-start gap-2 text-xs text-slate-600">
            <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
            <span>
              100% Satisfaction Guarantee. 1-on-1 teacher orientation session included after enrollment.
            </span>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 rounded-xl shadow-md shadow-brand-500/20 hover:shadow-lg transition-all flex items-center gap-1.5"
            >
              {isSubmitting ? (
                <>
                  <Spinner size="sm" />
                  <span>Confirming Enrollment...</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" />
                  <span>Confirm Enrollment ({formattedPrice})</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
