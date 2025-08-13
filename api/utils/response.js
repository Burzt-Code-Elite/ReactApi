// Utility functions for API responses

export const createSuccessResponse = (data, message = 'Success') => {
  return {
    success: true,
    message,
    data,
    timestamp: new Date().toISOString()
  };
};

export const createErrorResponse = (message, statusCode = 400, details = null) => {
  return {
    success: false,
    error: {
      message,
      statusCode,
      details,
      timestamp: new Date().toISOString()
    }
  };
};

export const handleMethodNotAllowed = (res, allowedMethods = []) => {
  res.setHeader('Allow', allowedMethods);
  return res.status(405).json(
    createErrorResponse('Method not allowed', 405, { allowedMethods })
  );
};

export const validateRequiredFields = (data, requiredFields) => {
  const missingFields = requiredFields.filter(field => !data[field]);
  
  if (missingFields.length > 0) {
    return {
      isValid: false,
      error: createErrorResponse(
        'Missing required fields', 
        400, 
        { missingFields }
      )
    };
  }

  return { isValid: true };
};

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export const applyCorsHeaders = (res) => {
  Object.entries(corsHeaders).forEach(([key, value]) => {
    res.setHeader(key, value);
  });
};