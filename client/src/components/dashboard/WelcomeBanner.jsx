import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, BookOpen, Star, Users, Award } from 'lucide-react';

export default function WelcomeBanner({ totalCourses, myBookingsCount, onOpenBookings }) {
  const { user } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'Parent';

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-indigo-900 text-white shadow-xl shadow-brand-900/10 mb-8">
      {/* Background ambient lighting */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Main Greeting */}
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-brand-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Parent Learning Portal</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-indigo-200 to-white">{firstName}</span>! 👋
            </h1>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Explore curated live interactive courses for your child. Search by subject, filter by grade & price, and secure their learning journey today.
            </p>
          </div>

          {/* KPI Mini-Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center text-brand-300 mb-1">
                <BookOpen className="w-4 h-4" />
              </div>
              <p className="text-xl sm:text-2xl font-black text-white">{totalCourses || 30}</p>
              <p className="text-[11px] font-medium text-slate-300 uppercase tracking-wider">Live Courses</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center text-amber-400 mb-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <p className="text-xl sm:text-2xl font-black text-white">4.8</p>
              <p className="text-[11px] font-medium text-slate-300 uppercase tracking-wider">Avg Rating</p>
            </div>

            {onOpenBookings && (
              <button
                onClick={onOpenBookings}
                className="col-span-2 sm:col-span-1 bg-white/15 hover:bg-white/20 transition-colors backdrop-blur-md border border-white/20 rounded-2xl p-3.5 text-center cursor-pointer group"
              >
                <div className="flex items-center justify-center text-emerald-400 mb-1 group-hover:scale-110 transition-transform">
                  <Award className="w-4 h-4" />
                </div>
                <p className="text-xl sm:text-2xl font-black text-white">{myBookingsCount || 0}</p>
                <p className="text-[11px] font-medium text-slate-200 uppercase tracking-wider underline decoration-white/40">My Bookings</p>
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
