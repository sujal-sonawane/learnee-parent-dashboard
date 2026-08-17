/**
 * Input validation utility functions
 */

export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  // RFC 5322 compliant regex for standard email validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email.trim());
}

export function validateSignup({ name, email, password, confirmPassword }) {
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Full name must be at least 2 characters long.');
  }

  if (!email || !isValidEmail(email)) {
    errors.push('Please enter a valid email address.');
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }

  if (password !== confirmPassword) {
    errors.push('Passwords do not match.');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateLogin({ email, password }) {
  const errors = [];

  if (!email || !isValidEmail(email)) {
    errors.push('Please enter a valid email address.');
  }

  if (!password || typeof password !== 'string' || password.length === 0) {
    errors.push('Password is required.');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateBooking({ courseId, childName, childGrade }) {
  const errors = [];

  if (!courseId || isNaN(Number(courseId))) {
    errors.push('A valid course ID is required.');
  }

  if (!childName || typeof childName !== 'string' || childName.trim().length < 2) {
    errors.push("Child's full name must be at least 2 characters long.");
  }

  if (!childGrade || typeof childGrade !== 'string' || childGrade.trim().length === 0) {
    errors.push("Child's grade is required.");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}
