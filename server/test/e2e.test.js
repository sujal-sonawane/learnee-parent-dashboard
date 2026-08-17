import assert from 'node:assert';

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🚀 Starting Comprehensive Learniee Test Suite...\n');
  let passedCount = 0;
  let failedCount = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ PASSED: ${name}`);
      passedCount++;
    } catch (err) {
      console.error(`  ❌ FAILED: ${name}`);
      console.error(`     Error: ${err.message}`);
      failedCount++;
    }
  }

  // 1. Health check
  await test('GET /api/health should return status healthy', async () => {
    const res = await fetch(`${BASE_URL}/health`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.status, 'healthy');
  });

  // 2. Auth - Default parent login
  let parentToken = '';
  await test('POST /api/auth/login with seed parent credentials should succeed', async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'parent@learniee.com',
        password: 'Password123!'
      })
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.token, 'Should return JWT token');
    assert.strictEqual(data.user.email, 'parent@learniee.com');
    assert.strictEqual(data.user.password, undefined, 'Password should never be returned');
    parentToken = data.token;
  });

  // 3. Auth - Invalid password
  await test('POST /api/auth/login with incorrect password should return 401', async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'parent@learniee.com',
        password: 'WrongPassword999!'
      })
    });
    assert.strictEqual(res.status, 401);
    const data = await res.json();
    assert.strictEqual(data.success, false);
    assert.ok(data.error);
  });

  // 4. Auth - Signup new user
  const randomEmail = `testparent_${Date.now()}@example.com`;
  let newCreatedToken = '';
  await test('POST /api/auth/signup should create user and return JWT', async () => {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Anita Verma',
        email: randomEmail,
        password: 'Password123!',
        confirmPassword: 'Password123!'
      })
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.token);
    assert.strictEqual(data.user.name, 'Anita Verma');
    assert.strictEqual(data.user.email, randomEmail);
    newCreatedToken = data.token;
  });

  // 5. Auth - Signup duplicate email
  await test('POST /api/auth/signup with duplicate email should return 409 Conflict', async () => {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Duplicate User',
        email: randomEmail,
        password: 'Password123!',
        confirmPassword: 'Password123!'
      })
    });
    assert.strictEqual(res.status, 409);
    const data = await res.json();
    assert.strictEqual(data.success, false);
  });

  // 6. Auth - Signup validation: mismatched passwords
  await test('POST /api/auth/signup with mismatched passwords should return 400', async () => {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Mismatched User',
        email: 'mismatch@example.com',
        password: 'Password123!',
        confirmPassword: 'DifferentPassword!'
      })
    });
    assert.strictEqual(res.status, 400);
    const data = await res.json();
    assert.strictEqual(data.success, false);
  });

  // 7. Protected Route - GET /api/auth/me with valid token
  await test('GET /api/auth/me with valid token should return current user', async () => {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${parentToken}` }
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.user.email, 'parent@learniee.com');
  });

  // 8. Protected Route - GET /api/auth/me without token
  await test('GET /api/auth/me without token should return 401 Unauthorized', async () => {
    const res = await fetch(`${BASE_URL}/auth/me`);
    assert.strictEqual(res.status, 401);
    const data = await res.json();
    assert.strictEqual(data.success, false);
  });

  // 9. Course Catalog - Default pagination
  await test('GET /api/courses should return 8 courses on page 1 with metadata', async () => {
    const res = await fetch(`${BASE_URL}/courses`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.courses.length, 8);
    assert.strictEqual(data.pagination.page, 1);
    assert.strictEqual(data.pagination.limit, 8);
    assert.strictEqual(data.pagination.total, 30);
    assert.strictEqual(data.pagination.totalPages, 4);
  });

  // 10. Course Search - Case-insensitive title & subject search
  await test('GET /api/courses?search=math should return mathematics courses', async () => {
    const res = await fetch(`${BASE_URL}/courses?search=math`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.pagination.total >= 6, 'Should find all math courses');
    data.courses.forEach((c) => {
      const match =
        c.title.toLowerCase().includes('math') ||
        c.subject.toLowerCase().includes('math') ||
        c.description.toLowerCase().includes('math');
      assert.ok(match, `Course "${c.title}" should match search "math"`);
    });
  });

  // 11. Course Filter - Grade filter
  await test('GET /api/courses?grade=Grade%208 should return only Grade 8 courses', async () => {
    const res = await fetch(`${BASE_URL}/courses?grade=Grade%208`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.courses.length > 0);
    data.courses.forEach((c) => {
      assert.strictEqual(c.grade, 'Grade 8');
    });
  });

  // 12. Course Filter - Subject filter
  await test('GET /api/courses?subject=Computer%20Science should return only CS courses', async () => {
    const res = await fetch(`${BASE_URL}/courses?subject=Computer%20Science`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.courses.length >= 4);
    data.courses.forEach((c) => {
      assert.strictEqual(c.subject, 'Computer Science');
    });
  });

  // 13. Course Filter - Price Range
  await test('GET /api/courses?minPrice=1000&maxPrice=2000 should filter within price range', async () => {
    const res = await fetch(`${BASE_URL}/courses?minPrice=1000&maxPrice=2000`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    data.courses.forEach((c) => {
      assert.ok(c.price >= 1000 && c.price <= 2000, `Price ${c.price} out of range`);
    });
  });

  // 14. Course Filter - Teacher Rating
  await test('GET /api/courses?rating=4.8 should return courses with rating >= 4.8', async () => {
    const res = await fetch(`${BASE_URL}/courses?rating=4.8`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    data.courses.forEach((c) => {
      assert.ok(c.teacher_rating >= 4.8, `Rating ${c.teacher_rating} below 4.8`);
    });
  });

  // 15. Combinable Multi-Filters
  await test('GET /api/courses with multiple combinable filters together', async () => {
    const url = `${BASE_URL}/courses?grade=Grade%208&subject=Mathematics&minPrice=500&maxPrice=2500&rating=4.0`;
    const res = await fetch(url);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    data.courses.forEach((c) => {
      assert.strictEqual(c.grade, 'Grade 8');
      assert.strictEqual(c.subject, 'Mathematics');
      assert.ok(c.price >= 500 && c.price <= 2500);
      assert.ok(c.teacher_rating >= 4.0);
    });
  });

  // 16. Sorting - Price: Low to High
  await test('GET /api/courses?sort=price_asc should return courses sorted in ascending price', async () => {
    const res = await fetch(`${BASE_URL}/courses?sort=price_asc&limit=30`);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    for (let i = 0; i < data.courses.length - 1; i++) {
      assert.ok(
        data.courses[i].price <= data.courses[i + 1].price,
        `Course ${i} (${data.courses[i].price}) > Course ${i + 1} (${data.courses[i + 1].price})`
      );
    }
  });

  // 17. Sorting - Price: High to Low
  await test('GET /api/courses?sort=price_desc should return courses sorted in descending price', async () => {
    const res = await fetch(`${BASE_URL}/courses?sort=price_desc&limit=30`);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    for (let i = 0; i < data.courses.length - 1; i++) {
      assert.ok(
        data.courses[i].price >= data.courses[i + 1].price,
        `Course ${i} (${data.courses[i].price}) < Course ${i + 1} (${data.courses[i + 1].price})`
      );
    }
  });

  // 18. Sorting - Rating: High to Low
  await test('GET /api/courses?sort=rating_desc should return courses sorted by rating descending', async () => {
    const res = await fetch(`${BASE_URL}/courses?sort=rating_desc&limit=30`);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    for (let i = 0; i < data.courses.length - 1; i++) {
      assert.ok(
        data.courses[i].teacher_rating >= data.courses[i + 1].teacher_rating,
        `Rating ${data.courses[i].teacher_rating} < Rating ${data.courses[i + 1].teacher_rating}`
      );
    }
  });

  // 19. Pagination - Page 2
  await test('GET /api/courses?page=2&limit=8 should return courses with correct offset', async () => {
    const resPage1 = await fetch(`${BASE_URL}/courses?page=1&limit=8`);
    const data1 = await resPage1.json();
    const resPage2 = await fetch(`${BASE_URL}/courses?page=2&limit=8`);
    const data2 = await resPage2.json();

    assert.strictEqual(data2.pagination.page, 2);
    assert.notStrictEqual(data1.courses[0].id, data2.courses[0].id);
  });

  // 20. Single Course Detail
  await test('GET /api/courses/1 should return course details', async () => {
    const res = await fetch(`${BASE_URL}/courses/1`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.course.id, 1);
    assert.ok(data.course.title);
  });

  // 21. Non-existent course detail
  await test('GET /api/courses/99999 should return 404', async () => {
    const res = await fetch(`${BASE_URL}/courses/99999`);
    assert.strictEqual(res.status, 404);
    const data = await res.json();
    assert.strictEqual(data.success, false);
  });

  // 22. Filter Metadata
  await test('GET /api/courses/meta/filters should return subjects, grades and price ranges', async () => {
    const res = await fetch(`${BASE_URL}/courses/meta/filters`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.meta.grades.length === 10);
    assert.ok(data.meta.subjects.length > 5);
    assert.ok(data.meta.minPrice >= 0);
  });

  // 23. Bookings - Create Booking (Authorized)
  await test('POST /api/bookings should enroll child in course', async () => {
    const res = await fetch(`${BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${parentToken}`
      },
      body: JSON.stringify({
        courseId: 2, // Advanced Algebra
        childName: 'Aarav Sharma',
        childGrade: 'Grade 8',
        notes: 'Enrolled for term 1 exams'
      })
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.booking.child_name, 'Aarav Sharma');
    assert.strictEqual(data.booking.course_id, 2);
  });

  // 24. Bookings - Create Booking (Unauthorized)
  await test('POST /api/bookings without token should return 401', async () => {
    const res = await fetch(`${BASE_URL}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        courseId: 2,
        childName: 'Aarav',
        childGrade: 'Grade 8'
      })
    });
    assert.strictEqual(res.status, 401);
  });

  // 25. Bookings - Retrieve my bookings
  await test('GET /api/bookings/my should return parent enrolled courses', async () => {
    const res = await fetch(`${BASE_URL}/bookings/my`, {
      headers: { Authorization: `Bearer ${parentToken}` }
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.bookings.length >= 1);
    assert.ok(data.bookings[0].course, 'Should join with course details');
  });

  // 26. Logout confirmation
  await test('POST /api/auth/logout with token should succeed', async () => {
    const res = await fetch(`${BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${parentToken}` }
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
  });

  console.log('\n==================================================');
  console.log(`📊 Test Results: ${passedCount} Passed, ${failedCount} Failed`);
  console.log('==================================================\n');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
