import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { courseService } from '../services/courseService';
import { bookingService } from '../services/bookingService';

import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WelcomeBanner from '../components/dashboard/WelcomeBanner';
import SearchBar from '../components/dashboard/SearchBar';
import FilterPanel from '../components/dashboard/FilterPanel';
import ActiveFilters from '../components/dashboard/ActiveFilters';
import SortDropdown from '../components/dashboard/SortDropdown';
import CourseGrid from '../components/dashboard/CourseGrid';
import Pagination from '../components/dashboard/Pagination';
import CourseModal from '../components/dashboard/CourseModal';
import BookingModal from '../components/dashboard/BookingModal';
import MyBookingsModal from '../components/bookings/MyBookingsModal';

const INITIAL_FILTERS = {
  grade: '',
  subject: '',
  minPrice: '',
  maxPrice: '',
  rating: ''
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { error: toastError } = useToast();

  // Search & Filter States
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const limit = 8;

  // Data States
  const [courses, setCourses] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 8,
    total: 0,
    totalPages: 1
  });
  const [stats, setStats] = useState({ totalAvailable: 30, filteredCount: 30 });
  const [isLoading, setIsLoading] = useState(true);

  // Bookings State
  const [myBookings, setMyBookings] = useState([]);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);

  // Modal States
  const [selectedCourseForModal, setSelectedCourseForModal] = useState(null);
  const [bookingCourse, setBookingCourse] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Debounce search input by 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset page on search change
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Load Parent Bookings on mount
  const fetchBookings = useCallback(async () => {
    try {
      const data = await bookingService.getMyBookings();
      if (data.success) {
        setMyBookings(data.bookings || []);
      }
    } catch (err) {
      console.error('Failed to load parent bookings:', err);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  // Main Fetch Courses Effect
  const fetchCourses = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await courseService.getCourses({
        search: debouncedSearch,
        grade: filters.grade,
        subject: filters.subject,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        rating: filters.rating,
        sort,
        page,
        limit
      });

      if (res.success) {
        setCourses(res.courses || res.data || []);
        setPagination(res.pagination);
        if (res.stats) setStats(res.stats);
      }
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to retrieve courses. Please check connection.';
      toastError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, filters, sort, page, limit, toastError]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Filter Handlers
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset page to 1 whenever filters change
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSearch('');
    setDebouncedSearch('');
    setSort('default');
    setPage(1);
  };

  const handleRemoveSingleFilter = (key) => {
    if (key === 'search') {
      setSearch('');
      setDebouncedSearch('');
    } else {
      setFilters((prev) => ({ ...prev, [key]: '' }));
    }
    setPage(1);
  };

  const handleSortChange = (newSort) => {
    setSort(newSort);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    // Smooth scroll to top of course section
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // Booking Success callback
  const handleBookingSuccess = (newBooking) => {
    setMyBookings((prev) => [newBooking, ...prev]);
  };

  const bookedCourseIds = myBookings.map((b) => b.course_id);

  const isAnyFilterActive = Boolean(
    search.trim() ||
    filters.grade ||
    filters.subject ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.rating
  );

  const activeFilterCount = [
    Boolean(search.trim()),
    Boolean(filters.grade),
    Boolean(filters.subject),
    Boolean(filters.minPrice),
    Boolean(filters.maxPrice),
    Boolean(filters.rating)
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      
      {/* Top Navbar */}
      <Navbar onOpenBookings={() => setIsMyBookingsOpen(true)} />

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome & Stats Banner */}
        <WelcomeBanner
          totalCourses={stats.totalAvailable}
          myBookingsCount={myBookings.length}
          onOpenBookings={() => setIsMyBookingsOpen(true)}
        />

        {/* Search Bar & Mobile Trigger */}
        <div className="mb-6">
          <SearchBar
            value={search}
            onChange={setSearch}
            onClear={() => setSearch('')}
            onToggleMobileFilters={() => setMobileFiltersOpen(true)}
            activeFilterCount={activeFilterCount}
          />
        </div>

        {/* Dashboard 2-Column Grid (Sidebar Filters + Courses Main) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* Left Column: Filter Sidebar (Desktop) */}
          <div className="hidden lg:block lg:col-span-1">
            <FilterPanel
              filters={filters}
              onChange={handleFiltersChange}
              onClear={handleClearFilters}
            />
          </div>

          {/* Right Column: Course Catalog */}
          <div className="lg:col-span-3">
            
            {/* Catalog Toolbar: Active Filters, Results Count & Sorting */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 mb-6 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {isLoading ? 'Searching courses...' : `${pagination.total || courses.length} Courses Found`}
                </h2>
                <p className="text-xs text-slate-500">
                  {isAnyFilterActive
                    ? 'Displaying filtered course results'
                    : 'Showing all recommended live courses'}
                </p>
              </div>

              {/* Sorting Selector */}
              <SortDropdown value={sort} onChange={handleSortChange} />
            </div>

            {/* Active Filter Chips */}
            <ActiveFilters
              filters={filters}
              search={debouncedSearch}
              onRemoveFilter={handleRemoveSingleFilter}
              onClearAll={handleClearFilters}
            />

            {/* Courses Grid with Loading, Empty & Populated States */}
            <CourseGrid
              courses={courses}
              isLoading={isLoading}
              onViewDetails={(course) => setSelectedCourseForModal(course)}
              onBookCourse={(course) => setBookingCourse(course)}
              onResetFilters={handleClearFilters}
              hasFilters={isAnyFilterActive}
              bookedCourseIds={bookedCourseIds}
            />

            {/* Numbered Pagination Controls */}
            {!isLoading && (
              <Pagination
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            )}

          </div>

        </div>

      </main>

      {/* Course Detail Modal */}
      <CourseModal
        course={selectedCourseForModal}
        isOpen={Boolean(selectedCourseForModal)}
        onClose={() => setSelectedCourseForModal(null)}
        onBookCourse={(course) => setBookingCourse(course)}
      />

      {/* Course Booking Modal */}
      <BookingModal
        course={bookingCourse}
        isOpen={Boolean(bookingCourse)}
        onClose={() => setBookingCourse(null)}
        onSuccess={handleBookingSuccess}
      />

      {/* Parent's Enrolled Courses Modal */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={myBookings}
      />

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <FilterPanel
          filters={filters}
          onChange={handleFiltersChange}
          onClear={handleClearFilters}
          isMobile={true}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
}
