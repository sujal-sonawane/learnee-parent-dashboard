import React from 'react';
import { X, Calendar, User, BookOpen, CheckCircle, Clock, ExternalLink } from 'lucide-react';

export default function MyBookingsModal({ isOpen, onClose, bookings = [] }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div>
            <h2 className="text-xl font-black text-slate-900">
              My Enrolled Courses ({bookings.length})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Active courses booked for your children on Learniee
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mx-auto">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No active enrolments yet</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Browse our course catalog and click "Book Course" to enroll your child in interactive live classes.
              </p>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className="p-4 bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-brand-100 text-brand-800">
                      {b.course?.subject || 'Course'}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Confirmed
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900">
                    {b.course?.title || 'Enrolled Course'}
                  </h4>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium text-slate-700">
                      <User className="w-3.5 h-3.5 text-brand-600" />
                      Student: {b.child_name} ({b.child_grade})
                    </span>

                    {b.course?.teacher_name && (
                      <span>• Teacher: {b.course.teacher_name}</span>
                    )}

                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {new Date(b.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  {b.notes && (
                    <p className="text-[11px] text-slate-600 bg-white/70 p-2 rounded-lg border border-slate-200 mt-1">
                      <span className="font-semibold">Parent Note:</span> {b.notes}
                    </p>
                  )}
                </div>

                <div className="shrink-0 text-right sm:border-l sm:border-slate-200 sm:pl-4">
                  {b.course?.price && (
                    <p className="text-sm font-extrabold text-slate-900">
                      ₹{b.course.price.toLocaleString('en-IN')}
                    </p>
                  )}
                  <p className="text-[10px] text-slate-400">Weekly Live Session</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-slate-700 bg-slate-200 hover:bg-slate-300 rounded-xl transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
