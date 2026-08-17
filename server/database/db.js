import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const COURSES_FILE = path.join(DATA_DIR, 'courses.json');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helper to safely read a collection file
function readCollection(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2), 'utf-8');
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
}

// Helper to atomically write a collection file
function writeCollection(filePath, data) {
  try {
    const tempPath = `${filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempPath, filePath);
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    throw new Error(`Database write error on ${path.basename(filePath)}`);
  }
}

// User Model Methods
export const userDb = {
  findAll: () => readCollection(USERS_FILE),
  
  findById: (id) => {
    const users = readCollection(USERS_FILE);
    return users.find((u) => u.id === Number(id)) || null;
  },

  findByEmail: (email) => {
    const users = readCollection(USERS_FILE);
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim()) || null;
  },

  create: (userData) => {
    const users = readCollection(USERS_FILE);
    const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser = {
      id: newId,
      name: userData.name.trim(),
      email: userData.email.toLowerCase().trim(),
      password: userData.password,
      role: userData.role || 'parent',
      created_at: new Date().toISOString()
    };
    users.push(newUser);
    writeCollection(USERS_FILE, users);
    return newUser;
  }
};

// Course Model Methods
export const courseDb = {
  findAll: () => readCollection(COURSES_FILE),

  findById: (id) => {
    const courses = readCollection(COURSES_FILE);
    return courses.find((c) => c.id === Number(id)) || null;
  },

  saveAll: (courses) => {
    writeCollection(COURSES_FILE, courses);
  },

  /**
   * Advanced query runner with multi-filtering, case-insensitive search,
   * flexible sorting, and pagination metadata.
   */
  query: ({
    search = '',
    grade = '',
    subject = '',
    minPrice = null,
    maxPrice = null,
    rating = null,
    sort = 'default',
    page = 1,
    limit = 8
  }) => {
    let courses = readCollection(COURSES_FILE);

    // 1. Search filter (title, subject, or description)
    if (search && search.trim() !== '') {
      const searchNormalized = search.toLowerCase().trim();
      courses = courses.filter((c) =>
        c.title.toLowerCase().includes(searchNormalized) ||
        c.subject.toLowerCase().includes(searchNormalized) ||
        (c.description && c.description.toLowerCase().includes(searchNormalized))
      );
    }

    // 2. Grade filter
    if (grade && grade.trim() !== '' && grade.toLowerCase() !== 'all') {
      const gradeNormalized = grade.toLowerCase().trim();
      courses = courses.filter((c) => c.grade.toLowerCase() === gradeNormalized);
    }

    // 3. Subject filter
    if (subject && subject.trim() !== '' && subject.toLowerCase() !== 'all') {
      const subjectNormalized = subject.toLowerCase().trim();
      courses = courses.filter((c) => c.subject.toLowerCase() === subjectNormalized);
    }

    // 4. Min Price filter
    if (minPrice !== null && minPrice !== '' && !isNaN(Number(minPrice))) {
      const min = Number(minPrice);
      courses = courses.filter((c) => c.price >= min);
    }

    // 5. Max Price filter
    if (maxPrice !== null && maxPrice !== '' && !isNaN(Number(maxPrice))) {
      const max = Number(maxPrice);
      courses = courses.filter((c) => c.price <= max);
    }

    // 6. Rating filter (minimum rating threshold)
    if (rating !== null && rating !== '' && !isNaN(Number(rating))) {
      const minRating = Number(rating);
      courses = courses.filter((c) => c.teacher_rating >= minRating);
    }

    // Total matched before pagination
    const total = courses.length;

    // 7. Sorting
    switch (sort) {
      case 'price_asc':
        courses.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        courses.sort((a, b) => b.price - a.price);
        break;
      case 'rating_desc':
        courses.sort((a, b) => b.teacher_rating - a.teacher_rating);
        break;
      case 'title_asc':
        courses.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'newest':
        courses.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
      case 'default':
      default:
        // Default sort: highest rating, then newer
        courses.sort((a, b) => (b.teacher_rating - a.teacher_rating) || (b.id - a.id));
        break;
    }

    // 8. Pagination calculation
    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const pageLimit = Math.max(1, Math.min(100, parseInt(limit, 10) || 8));
    const totalPages = Math.ceil(total / pageLimit) || 1;
    const offset = (currentPage - 1) * pageLimit;
    const paginatedCourses = courses.slice(offset, offset + pageLimit);

    return {
      courses: paginatedCourses,
      pagination: {
        page: currentPage,
        limit: pageLimit,
        total,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPrevPage: currentPage > 1
      },
      stats: {
        totalAvailable: readCollection(COURSES_FILE).length,
        filteredCount: total
      }
    };
  }
};

// Booking Model Methods
export const bookingDb = {
  findAll: () => readCollection(BOOKINGS_FILE),

  findByUserId: (userId) => {
    const bookings = readCollection(BOOKINGS_FILE);
    const courses = readCollection(COURSES_FILE);
    
    // Join with course details for rich UI display
    return bookings
      .filter((b) => b.user_id === Number(userId))
      .map((b) => {
        const course = courses.find((c) => c.id === b.course_id);
        return {
          ...b,
          course: course || null
        };
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  create: (bookingData) => {
    const bookings = readCollection(BOOKINGS_FILE);
    const newId = bookings.length > 0 ? Math.max(...bookings.map((b) => b.id)) + 1 : 1;
    const newBooking = {
      id: newId,
      user_id: Number(bookingData.user_id),
      course_id: Number(bookingData.course_id),
      child_name: bookingData.child_name.trim(),
      child_grade: bookingData.child_grade.trim(),
      notes: bookingData.notes ? bookingData.notes.trim() : '',
      status: 'confirmed',
      created_at: new Date().toISOString()
    };
    bookings.push(newBooking);
    writeCollection(BOOKINGS_FILE, bookings);
    return newBooking;
  }
};
