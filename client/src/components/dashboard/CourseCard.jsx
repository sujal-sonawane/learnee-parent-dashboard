import React from 'react';
import { Star, Clock, BookOpen, User, ArrowRight, BookmarkPlus, CheckCircle } from 'lucide-react';

export default function CourseCard({ course, onViewDetails, onBookCourse, isBooked = false }) {
  // Format price in Indian Rupee format
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(course.price);

  // Subject color mapping
  const subjectBadgeColors = {
    Mathematics: 'bg-blue-50 text-blue-700 border-blue-200',
    Science: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Physics: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    Chemistry: 'bg-purple-50 text-purple-700 border-purple-200',
    'Computer Science': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    Biology: 'bg-teal-50 text-teal-700 border-teal-200',
    English: 'bg-amber-50 text-amber-800 border-amber-200',
    'Social Studies': 'bg-rose-50 text-rose-700 border-rose-200'
  };

  const badgeClass = subjectBadgeColors[course.subject] || 'bg-brand-50 text-brand-700 border-brand-200';

  return (
    <div className="group bg-white rounded-3xl border border-slate-200/90 shadow-subtle hover:shadow-card-hover hover:border-brand-300/80 transition-all duration-300 flex flex-col overflow-hidden h-full">
      
      {/* Course Image & Badges */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={course.image_url}
          alt={course.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            // Graceful fallback if image fails to load
            e.target.src = 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase border backdrop-blur-md shadow-xs ${badgeClass}`}>
            {course.subject}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 backdrop-blur-md text-slate-800 border border-white/40 shadow-xs">
            {course.grade}
          </span>
        </div>

        {/* Level Tag on bottom left */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-black/60 backdrop-blur-md text-white border border-white/20">
            {course.level || 'All Levels'}
          </span>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating & Duration */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-lg text-amber-900 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{course.teacher_rating}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {course.duration}
              </span>
              <span className="flex items-center gap-1 text-slate-600">
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                {course.lessons_count || 16} lessons
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-base text-slate-900 line-clamp-1 group-hover:text-brand-600 transition-colors mb-1.5" title={course.title}>
            {course.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
            {course.description}
          </p>
        </div>

        {/* Teacher, Price & Actions Footer */}
        <div className="pt-3 border-t border-slate-100">
          
          {/* Teacher row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <div className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-[10px]">
                <User className="w-3 h-3" />
              </div>
              <span className="font-medium text-slate-800">{course.teacher_name}</span>
            </div>

            {/* Price */}
            <div className="text-right">
              <span className="text-base font-extrabold text-slate-900">
                {formattedPrice}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(course)}
              className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              View Details
            </button>

            <button
              type="button"
              onClick={() => onBookCourse(course)}
              className={`w-full py-2 px-3 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                isBooked
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm shadow-brand-500/20 hover:shadow-md'
              }`}
            >
              {isBooked ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Booked</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>Book Course</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
