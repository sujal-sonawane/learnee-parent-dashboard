# Learniee Parent Dashboard

[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=flat&logo=node.js)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-v3-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com)
[![Express](https://img.shields.io/badge/Express-4-000000?style=flat&logo=express)](https://expressjs.com)

> A polished full-stack web application for parents to search, filter, and enroll their children in courses.

---

## Overview

**Learniee** is a dedicated parent-facing course discovery and enrollment platform. It allows parents to explore structured live courses across multiple academic disciplines and grades (Grade 1 through Grade 10). 

The platform addresses the need for a fast, responsive, and intuitive interface where parents can search by subject/title, apply multi-criteria filters simultaneously, sort courses by price or instructor rating, inspect detailed course syllabi, and directly enroll their children.

---

## Features

- **Real Authentication**: Secure parent registration and login with bcrypt password hashing and JWT token issuance.
- **Session Persistence**: Automatic token validation and session restoration on page reload.
- **Protected Routes**: Client-side route guards (`/dashboard`, `/courses`) and server-side authorization middleware.
- **Course Search**: Fast, debounced (300ms), case-insensitive search across course titles, subjects, and descriptions.
- **Combinable Multi-Filters**:
  - **Grade**: Grade 1 through Grade 10.
  - **Subject**: Mathematics, Science, English, Physics, Chemistry, Computer Science, Biology, Social Studies.
  - **Price Range**: Minimum and maximum budget limits with presets.
  - **Teacher Rating**: Threshold filtering (3.0+, 3.5+, 4.0+, 4.5+ ⭐).
- **Active Filter Chips**: Dismissable tag badges for one-click filter removal.
- **Sorting Options**: Price: Low to High, Price: High to Low, Rating: High to Low, Course Name: A to Z, and Relevance.
- **Numbered Pagination**: Responsive pagination with previous/next controls, page numbers, and automatic reset to Page 1 on filter changes.
- **Empty / No-Results State**: Illustrated card with a direct "Clear All Filters" button when no results match.
- **Course Detail Modal**: In-depth course view covering curriculum highlights, instructor credentials, and batch schedules.
- **Child Enrollment & Bookings**: Direct enrollment form with student details and dedicated "My Enrolments" modal.
- **Responsive UI/UX**: Clean SaaS design system with accessible contrast, loading skeletons, and mobile filter drawers.

---

## Tech Stack

| Layer | Technologies Used |
|---|---|
| **Frontend** | React 18, Vite 6, Tailwind CSS, React Router v6, Axios, Lucide React |
| **Backend** | Node.js, Express.js, CORS, Dotenv, JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Database** | Persistent File-based Relational JSON Store with atomic disk operations |
| **Testing** | Node.js Native Test Runner with Assertions (26 end-to-end integration tests) |

---

## Architecture

The system follows a decoupled Single Page Application (SPA) and RESTful API architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                    React 18 SPA (Vite)                      │
│  - React Router v6 (Protected Route Guard)                  │
│  - AuthContext (Session Management & Token Storage)         │
│  - ToastContext (Interactive Notifications)                 │
│  - Tailwind CSS Component Design System                     │
│  - Axios Interceptors (Automatic JWT Injection & 401 Catch) │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTP / REST (Bearer JWT)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   Express.js Backend API                    │
│  - CORS & Body Parsers                                      │
│  - Centralized Config (`utils/config.js`)                   │
│  - JWT Verification Middleware (`authMiddleware.js`)        │
│  - Input Validation & Sanitization (`validator.js`)         │
│  - Centralized Error & 404 Handlers                         │
└──────────────────────────────┬──────────────────────────────┘
                               │ Atomic Reads / Writes
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                  Persistent Data Storage                    │
│  - `users.json` (Profiles & bcrypt password hashes)         │
│  - `courses.json` (30 Seed Courses with full metadata)      │
│  - `bookings.json` (Child enrollment records)               │
└─────────────────────────────────────────────────────────────┘
```

---

## Project Structure

```
root/
├── package.json                   # Root workspace scripts
├── .gitignore                     # Git ignore rules for node_modules, .env, build output
├── .env.example                   # Template environment variables
├── README.md                      # Complete project documentation
├── INTERVIEW_PREPARATION.md       # Technical interview Q&A guide
│
├── server/
│   ├── package.json               # Backend dependencies and scripts
│   ├── .env.example               # Backend env template
│   ├── .env                       # Backend local configuration
│   ├── server.js                  # Entrypoint, seeds DB, starts listener
│   ├── app.js                     # Express app, middleware, route mounting
│   ├── database/
│   │   ├── db.js                  # Database query engine and CRUD methods
│   │   ├── seed.js                # Database seeding script (30 courses + test user)
│   │   └── data/                  # Persistent JSON storage directory
│   ├── controllers/
│   │   ├── authController.js      # Signup, login, logout, getMe handlers
│   │   ├── courseController.js    # Query runner for search, filter, sort, paginate
│   │   └── bookingController.js   # Enrollment creation and retrieval
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT authentication middleware
│   │   └── errorHandler.js        # Global error and 404 handlers
│   ├── routes/
│   │   ├── authRoutes.js          # /api/auth routes
│   │   ├── courseRoutes.js        # /api/courses routes
│   │   └── bookingRoutes.js       # /api/bookings routes
│   ├── utils/
│   │   ├── config.js              # Centralized environment configuration
│   │   └── validator.js           # Email, password, and payload validation helpers
│   └── test/
│       └── e2e.test.js            # Comprehensive integration test suite (26 tests)
│
└── client/
    ├── package.json               # Frontend dependencies and scripts
    ├── vite.config.js             # Vite configuration with /api proxy
    ├── tailwind.config.js         # Theme extensions, brand colors, fonts
    ├── postcss.config.js          # PostCSS configuration
    ├── index.html                 # Entry HTML with Outfit & Inter typography
    └── src/
        ├── main.jsx               # React DOM bootstrap
        ├── App.jsx                # Router and Provider tree
        ├── index.css              # Tailwind directives and custom utility styles
        ├── context/
        │   ├── AuthContext.jsx    # Authentication state provider
        │   └── ToastContext.jsx   # Global toast notifications provider
        ├── services/
        │   ├── api.js             # Axios client with interceptors
        │   ├── authService.js     # Auth API methods
        │   ├── courseService.js   # Course API methods
        │   └── bookingService.js  # Booking API methods
        ├── components/
        │   ├── common/            # Navbar, Footer, ProtectedRoute, Toast, Spinner
        │   ├── dashboard/         # WelcomeBanner, SearchBar, FilterPanel, ActiveFilters,
        │   │                      # SortDropdown, CourseGrid, CourseCard, CourseSkeleton,
        │   │                      # CourseModal, BookingModal, Pagination, EmptyState
        │   └── bookings/          # MyBookingsModal
        └── pages/
            ├── LoginPage.jsx      # Parent login page
            ├── SignupPage.jsx     # Parent registration page
            ├── DashboardPage.jsx  # Main course catalog dashboard
            └── NotFoundPage.jsx   # 404 page
```

---

## Authentication

Authentication is implemented using industry-standard cryptography and stateless JSON Web Tokens:
1. **Password Hashing**: User passwords are salted with 10 rounds and hashed using `bcryptjs`. Passwords are never stored in plaintext and never included in API responses.
2. **JWT Tokens**: Upon successful authentication, the server signs a JWT containing the user's ID, email, name, and role with a 7-day expiration.
3. **Session Storage**: The client securely stores the token in `localStorage` and injects it via an Axios request interceptor as `Authorization: Bearer <token>`.
4. **Server Verification**: The `authMiddleware.js` middleware validates token integrity and freshness before granting access to protected endpoints (`/api/auth/me`, `/api/bookings`, `/api/bookings/my`).
5. **Session Expiration & Logout**: When a token expires or logout is invoked, the client evicts the token from storage, resets application state, and redirects the user to the login screen.

---

## Course Search & Filtering

The search and filtering engine is executed on the backend to simulate a real-world production database pipeline:
1. **Search**: Matches query strings across course titles, subjects, and descriptions using case-insensitive substring comparisons.
2. **Grade Filter**: Filters courses targeting a specific grade level (e.g. `Grade 8`).
3. **Subject Filter**: Filters by discipline (e.g. `Mathematics`, `Computer Science`).
4. **Price Filter**: Restricts courses within minimum and maximum price boundaries.
5. **Rating Filter**: Filters for courses with teacher ratings greater than or equal to the selected threshold (e.g. `4.5+`).
6. **Combinability**: All active criteria are combined using logical `AND` operations.
7. **Pagination Reset**: Whenever search terms or filters change, pagination automatically resets to Page 1 to prevent out-of-bounds page views.

---

## Data Storage

The assignment explicitly permits local JSON or SQLite data storage. This application implements a persistent, atomic JSON database engine with dedicated collection files in `server/database/data/`:
- `users.json`: Registered parent profiles and password hashes.
- `courses.json`: Catalog of 30 distinct courses.
- `bookings.json`: Enrolled student records.

All disk writes are executed atomically (writing to a temporary `.tmp` file before renaming) to prevent data corruption during server interrupts.

### Example Course Row

```json
{
  "id": 1,
  "title": "Vedic Mathematics & Speed Calculation",
  "subject": "Mathematics",
  "grade": "Grade 6",
  "description": "Master lightning-fast mental math techniques, shortcut tricks for multiplication, division, squares, and algebraic foundations.",
  "price": 1299,
  "teacher_name": "Anita Sharma",
  "teacher_rating": 4.9,
  "duration": "8 weeks",
  "lessons_count": 16,
  "level": "Intermediate",
  "image_url": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
  "created_at": "2026-01-10T10:00:00.000Z"
}
```

---

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/signup` — Register new parent account.
- `POST /api/auth/login` — Authenticate credentials and return JWT.
- `POST /api/auth/logout` — Confirm session termination (Protected).
- `GET /api/auth/me` — Return current authenticated parent profile (Protected).

### Course Endpoints
- `GET /api/courses` — Paginated list of courses with query parameters:
  - `search` (string)
  - `grade` (string)
  - `subject` (string)
  - `minPrice` (number)
  - `maxPrice` (number)
  - `rating` (number)
  - `sort` (`default`, `price_asc`, `price_desc`, `rating_desc`, `title_asc`)
  - `page` (number, default: 1)
  - `limit` (number, default: 8)
- `GET /api/courses/:id` — Retrieve single course details by ID.
- `GET /api/courses/meta/filters` — Return unique list of grades, subjects, and price limits for filter UI.

### Booking Endpoints (Protected)
- `POST /api/bookings` — Enroll a child into a course.
- `GET /api/bookings/my` — List all courses booked by the authenticated parent.

### Health Check
- `GET /api/health` — Returns server uptime and status.

---

## Installation

### 1. Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### 2. Install Dependencies
```bash
# Install Server dependencies
cd server
npm install

# Install Client dependencies
cd ../client
npm install
```

---

## Environment Variables

### Backend Configuration (`server/.env`):
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
CLIENT_URL=http://localhost:5173
```

### Frontend Configuration (`client/.env`):
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

*(Template files `.env.example` are provided in the repository root, `server/`, and `client/` directories.)*

---

## Running Locally

### Start Backend API Server
```bash
cd server
npm run dev
# Server listens on http://localhost:5000
```

### Start Frontend Client
```bash
cd client
npm run dev
# Client listens on http://localhost:5173
```

Navigate to **`http://localhost:5173`** in your browser.

---

## Testing

An automated integration test suite is located in `server/test/e2e.test.js` covering 26 critical test cases:

```bash
cd server
npm test
```

### Verified Test Cases:
- Health check availability.
- User registration with validation and duplicate email rejection.
- Password mismatch detection.
- Login authentication with valid and invalid credentials.
- Protected route token verification and unauthorized access denial.
- Title and subject case-insensitive search.
- Individual and combinable filter queries (Grade + Subject + Price + Rating).
- Ascending and descending price sorting, rating sorting.
- Pagination offsets and page slicing.
- Course detail lookups and 404 handling.
- Child enrollment creation and parent booking retrieval.

---

## Assumptions

1. **Parent-Centric Profile**: A parent account can enroll multiple children into different courses.
2. **Stateless JWTs**: Tokens are stored client-side in `localStorage` and transmitted via standard Authorization headers.
3. **Seed Data Volume**: A dataset of 30 courses across 8 subjects and 10 grade levels is sufficient to demonstrate multi-page pagination and multi-filter combinations.
4. **Currency**: All course pricing is denominated in Indian Rupees (`₹` / INR).

---

## What I Would Improve

For an enterprise production deployment, the following enhancements would be added:
1. **Relational Database**: Migrate to PostgreSQL with Prisma ORM for schema migrations, constraints, and connection pooling.
2. **Payment Gateway**: Integrate Razorpay or Stripe for automated checkout and webhook reconciliation.
3. **Child Profiles & Attendance**: Allow parents to manage individual child sub-profiles and track live class attendance.
4. **Real-Time Communication**: Integrate WebSockets (`Socket.io`) for live tutor-parent messaging and class notifications.
5. **Role-Based Access Control (RBAC)**: Admin interface for course creation, teacher management, and analytics.
6. **Cloud Asset Storage**: Upload course media assets to AWS S3 or Cloudinary with automated WebP optimization.

---

## Demo Credentials

> **Note:** The credentials below are pre-seeded for testing and evaluation purposes only.

- **Email:** `parent@learniee.com`
- **Password:** `Password123!`

You may also register a new parent account anytime using the **Sign Up** page.

---

## GitHub Repository

GitHub Repository:
`https://github.com/sujal-sonawane/learnee-parent-dashboard`

---

## Live Demo

Live Demo:
`https://learnee-parent-dashboard.vercel.app`
