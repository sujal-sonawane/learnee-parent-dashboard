import React from 'react';
import CourseCard from './CourseCard';
import CourseSkeleton from './CourseSkeleton';
import EmptyState from './EmptyState';

export default function CourseGrid({
  courses,
  isLoading,
  onViewDetails,
  onBookCourse,
  onResetFilters,
  hasFilters,
  bookedCourseIds = []
}) {
  if (isLoading) {
    return <CourseSkeleton count={6} />;
  }

  if (!courses || courses.length === 0) {
    return <EmptyState onReset={onResetFilters} hasFilters={hasFilters} />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onViewDetails={onViewDetails}
          onBookCourse={onBookCourse}
          isBooked={bookedCourseIds.includes(course.id)}
        />
      ))}
    </div>
  );
}
