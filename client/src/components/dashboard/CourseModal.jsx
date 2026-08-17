import React from 'react';
import {
  X,
  Star,
  Clock,
  BookOpen,
  User,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  BookmarkPlus
} from 'lucide-react';

export default function CourseModal({ course, isOpen, onClose, onBookCourse }) {
  if (!isOpen || !course) return null;

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(course.price);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 transform transition-all duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-56 w-full bg-slate-900">
          <img
            src={course.image_url}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />

          {/* Badges on banner */}
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-600 text-white shadow-sm">
                {course.subject}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md text-white border border-white/30">
                {course.grade}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/90 text-white">
                Live Interactive
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
              {course.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
            <div className="text-center">
              <span className="text-[11px] text-slate-500 block">Rating</span>
              <div className="flex items-center justify-center gap-1 font-bold text-slate-900 text-sm">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{course.teacher_rating} / 5.0</span>
              </div>
            </div>

            <div className="text-center border-l border-slate-200">
              <span className="text-[11px] text-slate-500 block">Duration</span>
              <span className="font-bold text-slate-900 text-sm">{course.duration}</span>
            </div>

            <div className="text-center border-l border-slate-200">
              <span className="text-[11px] text-slate-500 block">Curriculum</span>
              <span className="font-bold text-slate-900 text-sm">{course.lessons_count || 16} Lessons</span>
            </div>

            <div className="text-center border-l border-slate-200">
              <span className="text-[11px] text-slate-500 block">Level</span>
              <span className="font-bold text-slate-900 text-sm">{course.level || 'All Levels'}</span>
            </div>
          </div>

          {/* Overview Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
              Course Overview
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Instructor Profile */}
          <div className="p-4 bg-brand-50/50 rounded-2xl border border-brand-100 flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-bold text-slate-900">{course.teacher_name}</h4>
                <ShieldCheck className="w-4 h-4 text-brand-600" />
              </div>
              <p className="text-xs text-slate-500">
                Senior Verified Educator • Top Rated in {course.subject}
              </p>
            </div>
          </div>

          {/* What Your Child Will Learn */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Key Learning Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Concept clarity through real-life visual applications</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Small batch size (max 8 students per live session)</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Weekly quizzes, assignments & personalized feedback</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Completion certificate & progress report for parents</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <div>
            <span className="text-[11px] text-slate-500 font-medium block">Total Course Fee</span>
            <span className="text-2xl font-black text-slate-900">{formattedPrice}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 bg-slate-100 rounded-xl transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookCourse(course);
              }}
              className="px-5 py-2.5 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-md shadow-brand-500/20 hover:shadow-lg transition-all flex items-center gap-1.5"
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>Enroll Child Now</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
