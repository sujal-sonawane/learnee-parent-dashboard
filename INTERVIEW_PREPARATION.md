# Learniee — Technical Interview Preparation Guide

This document is designed to prepare you for technical rounds, code walkthroughs, and system design interviews for full-stack and frontend roles.

---

## 1. 60-Second Elevator Pitch

> *"Learniee is a full-stack Ed-Tech parent discovery platform built with React, Vite, Tailwind CSS on the frontend and Node.js with Express on the backend. It enables parents to discover, multi-filter, sort, and enroll their children in K-12 live interactive courses across Grades 1 through 10.*
>
> *I built it with a real JWT-based authentication system using bcrypt password hashing, persistent session management, and protected routes. The course catalog features an instant, combinable multi-filtering engine supporting grades, subjects, price boundaries, and teacher ratings with case-insensitive debounced search, responsive pagination, and child enrollment management. The entire system follows clean separation of concerns, defensive validation, loading skeletons, empty states, and comprehensive automated test suites."*

---

## 2. System Architecture

```
                               ┌──────────────────────────────────────────────┐
                               │             React 18 SPA (Vite)              │
                               │  - React Router v6 (Protected Route Guard)   │
                               │  - Auth & Toast Context Providers            │
                               │  - Tailwind CSS Component Design System      │
                               │  - Axios with Request & Response Interceptors│
                               └──────────────────────┬───────────────────────┘
                                                      │ HTTP / REST (JWT Bearer)
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │           Node.js / Express API              │
                               │  - CORS & Body Parsers                       │
                               │  - JWT Verification Middleware               │
                               │  - Controllers & Input Validation Layer      │
                               │  - Centralized Error & 404 Handlers          │
                               └──────────────────────┬───────────────────────┘
                                                      │ Atomic File Operations
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │          Persistent JSON Database            │
                               │  - Users (id, name, email, bcrypt password)  │
                               │  - Courses (30 seed courses, grades 1-10)    │
                               │  - Bookings (user_id, course_id, child_name) │
                               └──────────────────────────────────────────────┘
```

### Architecture Flow:
1. **User Action**: A parent searches or applies filters on the UI.
2. **State Management**: Search is debounced (300ms) to minimize redundant network requests. Filter updates immediately reset pagination to Page 1.
3. **HTTP Client Layer**: Axios makes a parameterized query to `GET /api/courses` with the active JWT attached in the `Authorization: Bearer <token>` header.
4. **Backend Routing & Middleware**: Express routes the request through CORS checks and the controller.
5. **Database Query Engine**: The controller calls the database module which executes filter pipelines (search query, grade matching, subject matching, price bounds, rating thresholds, sorting comparator, and pagination slicing).
6. **Response & Rendering**: Backend returns the paginated data slice along with pagination metadata (`total`, `totalPages`, `hasNextPage`). React renders course cards or loading skeletons with zero UI freezing.

---

## 3. Authentication Deep Dive

### 1. Password Hashing with `bcryptjs`
- Plaintext passwords are never stored. During signup (`POST /api/auth/signup`), the password is salted with 10 rounds (`bcrypt.genSalt(10)`) and hashed (`bcrypt.hash(password, salt)`).
- When logging in, `bcrypt.compare(candidatePassword, storedHash)` verifies the password in constant-time to mitigate timing attacks.

### 2. JWT Issuance & Verification
- Upon successful login or signup, the backend signs a JSON Web Token containing the user's ID, email, name, and role (`jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })`).
- The client saves the token in `localStorage` and sets the React `AuthContext` state.
- Axios request interceptor injects `Authorization: Bearer <token>` into outgoing requests.
- Express `authMiddleware.js` intercepts protected requests, validates the signature, handles expiration (`TokenExpiredError`), and attaches the user profile to `req.user`.

### 3. Session Persistence & Token Expiry
- When the page is reloaded, `AuthContext` executes an initialization `useEffect` calling `GET /api/auth/me`. If valid, the user state is restored immediately; if the token is expired or invalid, it is evicted and the user is redirected to `/login`.

### 4. Logout Mechanism
- Logout clears `localStorage` (`learniee_token`, `learniee_user`), resets `AuthContext` to `null`, confirms logout on the server, and uses `navigate('/login', { replace: true })`.

---

## 4. Search and Multi-Filtering Engine

### How Multiple Filters Combine:
The database query pipeline processes filters cumulatively:

```javascript
// Step 1: Text Search (title, subject, description)
if (search) {
  courses = courses.filter(c => 
    c.title.toLowerCase().includes(search) || 
    c.subject.toLowerCase().includes(search) ||
    c.description.toLowerCase().includes(search)
  );
}

// Step 2: Grade Filter
if (grade && grade !== 'all') {
  courses = courses.filter(c => c.grade.toLowerCase() === grade.toLowerCase());
}

// Step 3: Subject Filter
if (subject && subject !== 'all') {
  courses = courses.filter(c => c.subject.toLowerCase() === subject.toLowerCase());
}

// Step 4: Price Range Filter
if (minPrice) courses = courses.filter(c => c.price >= Number(minPrice));
if (maxPrice) courses = courses.filter(c => c.price <= Number(maxPrice));

// Step 5: Rating Filter (threshold check)
if (rating) courses = courses.filter(c => c.teacher_rating >= Number(rating));

// Step 6: Total count before slicing
const total = courses.length;

// Step 7: Sorting
// (price_asc, price_desc, rating_desc, title_asc, default)

// Step 8: Pagination Slicing
const paginatedCourses = courses.slice((page - 1) * limit, page * limit);
```

### Why Pagination Resets to Page 1:
When a parent is on Page 3 and applies a restrictive filter (e.g. `Subject: Physics`), the filtered dataset might only contain 4 total courses (1 page). If pagination remained on Page 3, the user would see a blank page. Resetting `page = 1` on every search or filter modification prevents this edge case.

---

## 5. Backend REST API Endpoints

| Endpoint | Method | Status Codes | Auth | Purpose |
|---|---|---|---|---|
| `/api/health` | GET | 200 | No | Health check, uptime & status verification |
| `/api/auth/signup` | POST | 201, 400, 409, 500 | No | Parent account registration with validation |
| `/api/auth/login` | POST | 200, 400, 401, 500 | No | Verify credentials, return signed JWT & user profile |
| `/api/auth/logout` | POST | 200 | Yes | Clear session confirmation |
| `/api/auth/me` | GET | 200, 401, 403 | Yes | Fetch authenticated parent user profile |
| `/api/courses` | GET | 200, 500 | No/Yes | Search, multi-filter, sort & paginate courses |
| `/api/courses/:id` | GET | 200, 404, 500 | No/Yes | Single course detail lookup |
| `/api/courses/meta/filters` | GET | 200 | No | Return dynamic filter metadata (grades, subjects) |
| `/api/bookings` | POST | 201, 400, 401, 404 | Yes | Enroll child into a course |
| `/api/bookings/my` | GET | 200, 401 | Yes | List parent's enrolled courses with details |

---

## 6. Database Schema & Data Models

### 1. `users` Model
- `id` (Integer, Primary Key)
- `name` (String, Required)
- `email` (String, Unique, Lowercase)
- `password` (String, Bcrypt Hashed)
- `role` (String, Default: `'parent'`)
- `created_at` (ISO Timestamp)

### 2. `courses` Model
- `id` (Integer, Primary Key)
- `title` (String, Required)
- `subject` (String, Enum: Math, Science, Physics, Chemistry, CS, Biology, English, Social Studies)
- `grade` (String, Values: 'Grade 1' through 'Grade 10')
- `description` (String)
- `price` (Number, e.g. 1499)
- `teacher_name` (String)
- `teacher_rating` (Number, Float e.g. 4.8)
- `duration` (String, e.g. "8 weeks")
- `lessons_count` (Integer, e.g. 16)
- `level` (String, e.g. 'Beginner', 'Intermediate', 'Advanced')
- `image_url` (String, Unsplash verified educational image)
- `created_at` (ISO Timestamp)

### 3. `bookings` Model
- `id` (Integer, Primary Key)
- `user_id` (Integer, Foreign Key -> `users.id`)
- `course_id` (Integer, Foreign Key -> `courses.id`)
- `child_name` (String, Required)
- `child_grade` (String, Required)
- `notes` (String, Optional)
- `status` (String, Default: `'confirmed'`)
- `created_at` (ISO Timestamp)

---

## 7. 25 In-Depth Technical Interview Questions & Answers

### Frontend Questions

#### Q1: Why did you choose React and Vite for this project?
**Answer:** React offers a modular component-driven architecture, robust declarative state management, and an extensive ecosystem. Vite provides instantaneous Hot Module Replacement (HMR) powered by native ES modules in development and highly optimized Rollup production bundles with tree-shaking and minification.

#### Q2: How does the application prevent unnecessary re-renders when filtering courses?
**Answer:** State updates are structured cleanly using `useCallback` for memoized handlers and `useEffect` with precise dependency arrays (`[debouncedSearch, filters, sort, page]`). The search input is debounced by 300ms so network requests are only dispatched after the user pauses typing rather than on every keystroke.

#### Q3: How do Protected Routes work in your React application?
**Answer:** The `ProtectedRoute` component wraps private routes (`/dashboard`, `/courses`). It consumes `AuthContext`. If authentication status is still being determined (`isLoading: true`), it renders a spinner. If unauthenticated, it redirects to `/login` using `<Navigate to="/login" state={{ from: location }} replace />`, preserving the return URL so the user is brought back after login.

#### Q4: How is client-side state synchronized with server data?
**Answer:** The dashboard maintains declarative state (`courses`, `pagination`, `stats`). When any filter chip, search term, sort dropdown, or page button is triggered, the query parameters are updated, triggering the fetch effect which updates the component state.

#### Q5: How did you implement responsive design for mobile and tablet users?
**Answer:** Using Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`), the course catalog uses a 1-column layout on mobile, 2-column on tablet, and 3-column on desktop. For filters, desktop users get a sticky sidebar while mobile users get an accessible collapsible slide-over drawer triggered by a dedicated filter button.

---

### Backend & API Questions

#### Q6: Why did you choose Express.js for the REST API?
**Answer:** Express is minimalist, unopinionated, and provides middleware-based request pipeline orchestration. It offers high throughput for asynchronous I/O and easy integration with custom security, authentication, and error-handling middlewares.

#### Q7: Where should filtering, sorting, and pagination happen — frontend or backend?
**Answer:** In production applications with large catalogs (thousands to millions of items), filtering, sorting, and pagination MUST happen on the **backend/database layer** to prevent transferring megabytes of unneeded data over the network and overwhelming client memory. In our application, the backend API parses query parameters and performs the filtering, sorting, and offset calculations before sending only the requested page slice to the client.

#### Q8: How does the backend handle case-insensitive search?
**Answer:** The incoming search query and database fields are normalized using `.toLowerCase().trim()` and evaluated across course titles, subjects, and descriptions using substring inclusion (`includes()`) or SQL `LIKE %query%` / `ILIKE`.

#### Q9: How are errors handled centrally on the backend?
**Answer:** Express route handlers catch errors with `try/catch` and pass them to `next(error)`. A centralized `errorHandler.js` middleware captures all unhandled exceptions, logs the error, and formats a consistent JSON response `{ success: false, error: message }` without leaking stack traces in production.

#### Q10: How do you prevent SQL injection / payload tampering?
**Answer:** All incoming payloads are validated and sanitized through `validator.js`. When using relational databases, parameterized prepared statements (`$1, $2` in Postgres or `?` in SQLite) ensure user inputs are treated strictly as data parameters rather than executable SQL code.

---

### Authentication & Security Questions

#### Q11: How does JWT authentication work and why is it stateless?
**Answer:** JWTs (JSON Web Tokens) are digitally signed strings containing a cryptographically verifiable payload (`id, email, role`). Because the server verifies the token's signature using a secret key without needing to look up an active session table in memory or Redis for every request, it is completely stateless and horizontally scalable across multiple server instances.

#### Q12: Why use bcrypt with salt rounds instead of SHA-256 or MD5 for password storage?
**Answer:** Standard cryptographic hashes like SHA-256 and MD5 are designed to be fast, making them vulnerable to brute-force attacks and GPU rainbow table lookups. `bcrypt` uses an adaptive key derivation algorithm (Eksblowfish) with an adjustable work factor (salt rounds) that intentionally makes password hashing computationally intensive and slow, thwarting offline attacks.

#### Q13: What happens when an expired JWT token is sent to the backend?
**Answer:** `jwt.verify` throws a `TokenExpiredError`. The backend `authMiddleware` catches this error and returns a `401 Unauthorized` with `{ error: "Your session has expired. Please log in again." }`. The client's Axios response interceptor detects the 401, clears the token from `localStorage`, and prompts the user to log in again.

#### Q14: How are CORS vulnerabilities mitigated?
**Answer:** The `cors` middleware is configured in `app.js` with explicit origin whitelisting (`process.env.CLIENT_URL`), allowed HTTP methods (`GET, POST, PUT, DELETE, OPTIONS`), and allowed headers (`Content-Type, Authorization`).

#### Q15: Why should passwords never be returned in API responses?
**Answer:** Even though passwords are hashed, returning password hashes in JSON responses exposes them to network sniffers, client-side logging, browser extension scraping, and XSS attacks. The user controllers explicitly sanitize output to only return safe attributes (`id, name, email, role, created_at`).

---

### Database & Scalability Questions

#### Q16: How is data persisted in this project?
**Answer:** The data is stored in structured JSON collections (`users.json`, `courses.json`, `bookings.json`) managed by an atomic file-write engine (`fs.writeFileSync` to a temporary file followed by atomic `fs.renameSync`). This prevents partial write corruption if the process crashes during disk I/O.

#### Q17: How would you migrate this project to PostgreSQL in production?
**Answer:** 
1. Define PostgreSQL schemas and migration scripts using Knex.js or Prisma ORM.
2. Replace `db.js` file reads with database connection pooling (`pg.Pool`).
3. Add B-Tree indexes on `courses.subject`, `courses.grade`, `courses.price`, and a Full-Text Search index (GIN/GiST) on `courses.title` and `courses.description`.
4. Update `courseController` to generate dynamic parameterized SQL queries: `WHERE subject = $1 AND price BETWEEN $2 AND $3 ORDER BY price ASC LIMIT $4 OFFSET $5`.

#### Q18: How would you implement course booking and prevent double bookings or race conditions?
**Answer:** In a relational database, wrap the booking and seat reduction in a database transaction (`BEGIN ... COMMIT`) with row-level locking (`SELECT * FROM courses WHERE id = $1 FOR UPDATE`). If `available_seats > 0`, insert the booking row, decrement `available_seats`, and commit the transaction.

#### Q19: How would you handle high traffic spikes during a course launch?
**Answer:**
- **Caching**: Implement a Redis cache for `GET /api/courses` and `GET /api/courses/:id` with cache invalidation when courses are updated.
- **CDN**: Place Cloudflare or AWS CloudFront in front of static frontend assets and cacheable API endpoints.
- **Load Balancing**: Run Node.js in cluster mode or behind an Nginx load balancer across containerized instances on AWS ECS or Kubernetes.

#### Q20: What is debouncing and why is it used on the course search bar?
**Answer:** Debouncing is a rate-limiting technique that delays function execution until a specified duration (e.g. 300ms) has elapsed since the last time the event was triggered. Without debouncing, typing "Mathematics" (11 characters) would fire 11 API requests; with debouncing, only 1 request is fired when typing stops.

---

### Code Quality & Testing Questions

#### Q21: What automated tests did you implement and why?
**Answer:** I created an end-to-end integration test suite (`server/test/e2e.test.js`) with 26 test cases testing health checks, registration validation, duplicate email handling, login success/failure, protected route token checks, course multi-filter combinations, ascending/descending sorting, pagination offsets, and course bookings.

#### Q22: How does the application handle empty/no-results states?
**Answer:** When no courses match the selected search or filter criteria, rather than displaying a blank screen or freezing, the application displays an illustrated `EmptyState` component explaining that no courses matched and providing a "Clear All Filters" button that resets all filters in one click.

#### Q23: How do you handle loading states across the app?
**Answer:** 
- During course discovery, animated `CourseSkeleton` cards render with shimmering gradient animations.
- During login and signup submissions, buttons display an accessible spinner and disable clicks to prevent duplicate submissions.
- During initial auth check, a fullscreen spinner verifies the stored session.

#### Q24: How would you implement automated payments (e.g., Razorpay/Stripe)?
**Answer:**
1. Parent clicks "Book Course". Client calls backend `POST /api/payments/create-order`.
2. Backend initializes order with Razorpay/Stripe SDK and returns `order_id`.
3. Client opens Razorpay Checkout modal.
4. Upon payment completion, Razorpay sends a webhook with cryptographic signature to `POST /api/payments/webhook`.
5. Backend verifies signature, changes booking status to `paid`, generates invoice PDF, and sends confirmation email.

#### Q25: What are the key takeaways you learned while building this project?
**Answer:** 
- The importance of co-designing client state and REST API query contracts.
- How to structure clean separation of concerns across controllers, middleware, and database layers.
- How to build accessible, polished SaaS user experiences with responsive layouts, debounced inputs, loading skeletons, and interactive feedback.
