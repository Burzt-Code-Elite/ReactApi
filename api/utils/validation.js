// Utility functions for data validation

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidUsername = (username) => {
  // Username must be 3-20 characters, alphanumeric and underscores only
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

export const isValidPassword = (password) => {
  // Password must be at least 6 characters
  return password && password.length >= 6;
};

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  // Basic sanitization - remove potential script tags and trim
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .trim();
};

export const validatePostData = (postData) => {
  const errors = [];
  
  if (!postData.title || postData.title.trim().length < 1) {
    errors.push('Title is required');
  }
  
  if (!postData.content || postData.content.trim().length < 1) {
    errors.push('Content is required');
  }
  
  if (!postData.author || postData.author.trim().length < 1) {
    errors.push('Author is required');
  }
  
  if (postData.title && postData.title.length > 200) {
    errors.push('Title must be less than 200 characters');
  }
  
  if (postData.tags && !Array.isArray(postData.tags)) {
    errors.push('Tags must be an array');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateUserData = (userData) => {
  const errors = [];
  
  if (!isValidUsername(userData.username)) {
    errors.push('Username must be 3-20 characters, alphanumeric and underscores only');
  }
  
  if (userData.email && !isValidEmail(userData.email)) {
    errors.push('Invalid email format');
  }
  
  if (userData.password && !isValidPassword(userData.password)) {
    errors.push('Password must be at least 6 characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};