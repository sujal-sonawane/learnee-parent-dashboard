import React from 'react';
import { GraduationCap, ShieldCheck, Heart, Sparkles, BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-slate-900 tracking-tight">
                Learniee
              </span>
            </div>
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              Empowering parents to discover, compare, and enroll in top-tier interactive live courses for Grade 1 to 10 students across STEM, humanities, and creative arts.
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Verified Instructors
              </span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Live Interactive Batches
              </span>
            </div>
          </div>

          {/* Quick Subjects */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Popular Subjects
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Vedic Mathematics</span></li>
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Python & Coding</span></li>
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Science & Physics</span></li>
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Public Speaking</span></li>
            </ul>
          </div>

          {/* Grades */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Grade Bands
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Primary (Grades 1 – 4)</span></li>
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Middle School (Grades 5 – 7)</span></li>
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Secondary (Grades 8 – 10)</span></li>
              <li><span className="hover:text-brand-600 transition-colors cursor-pointer">Olympiad Prep</span></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Learniee EdTech Inc. Built with care for Parent Course Discovery.</p>
          <p className="flex items-center gap-1">
            <span>Full-Stack Production Assignment</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
