import { courseDb } from '../database/db.js';

/**
 * GET /api/courses
 * List courses with full search, multi-filter, sort, and pagination
 */
export function getCourses(req, res, next) {
  try {
    const {
      search = '',
      grade = '',
      subject = '',
      minPrice,
      maxPrice,
      rating,
      sort = 'default',
      page = 1,
      limit = 8
    } = req.query;

    const result = courseDb.query({
      search,
      grade,
      subject,
      minPrice,
      maxPrice,
      rating,
      sort,
      page,
      limit
    });

    return res.status(200).json({
      success: true,
      data: result.courses,
      courses: result.courses, // backward compatibility with requirement spec
      pagination: result.pagination,
      stats: result.stats,
      filtersApplied: {
        search: search || null,
        grade: grade && grade !== 'all' ? grade : null,
        subject: subject && subject !== 'all' ? subject : null,
        minPrice: minPrice ? Number(minPrice) : null,
        maxPrice: maxPrice ? Number(maxPrice) : null,
        rating: rating ? Number(rating) : null,
        sort
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/courses/meta/filters
 * Returns unique subjects, grades, and price range metadata
 */
export function getCourseFiltersMeta(req, res, next) {
  try {
    const allCourses = courseDb.findAll();
    
    const grades = [
      'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
      'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'
    ];

    const subjects = Array.from(new Set(allCourses.map((c) => c.subject))).sort();
    const prices = allCourses.map((c) => c.price);
    const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
    const maxPrice = prices.length > 0 ? Math.max(...prices) : 5000;

    return res.status(200).json({
      success: true,
      meta: {
        grades,
        subjects,
        minPrice,
        maxPrice,
        ratings: [4.5, 4.0, 3.5, 3.0],
        sortOptions: [
          { label: 'Relevance / Recommended', value: 'default' },
          { label: 'Price: Low to High', value: 'price_asc' },
          { label: 'Price: High to Low', value: 'price_desc' },
          { label: 'Rating: High to Low', value: 'rating_desc' },
          { label: 'Course Name: A to Z', value: 'title_asc' }
        ]
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/courses/:id
 * Retrieve specific course detail
 */
export function getCourseById(req, res, next) {
  try {
    const { id } = req.params;
    const course = courseDb.findById(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        error: `Course with ID #${id} not found.`
      });
    }

    return res.status(200).json({
      success: true,
      course
    });
  } catch (error) {
    next(error);
  }
}
