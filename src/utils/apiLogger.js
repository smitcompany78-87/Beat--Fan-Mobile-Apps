/**
 * API Logger
 * Central logging utility for all API calls and responses
 */

/**
 * Get formatted timestamp
 * @returns {string} Formatted timestamp
 */
const getTimestamp = () => {
  return new Date().toISOString();
};

/**
 * Log API request
 * @param {string} method - HTTP method
 * @param {string} url - API endpoint
 * @param {any} body - Request body
 */
export const logApiRequest = (method, url, body) => {
  console.log(`🚀 [${getTimestamp()}] API Called: ${method} ${url}`);
  if (body) {
    console.log('📤 Request Body:', body);
  }
};

/**
 * Log API response
 * @param {string} method - HTTP method
 * @param {string} url - API endpoint
 * @param {any} data - Response data
 * @param {any} error - Response error
 */
export const logApiResponse = (method, url, data, error) => {
  console.log(`📨 [${getTimestamp()}] API Response: ${method} ${url}`);

  if (data) {
    console.log('📥 Response Data:', data);
  }

  if (error) {
    console.log('⚠️ Response Error:', error);
  }
};

/**
 * Log API error
 * @param {string} method - HTTP method
 * @param {string} url - API endpoint
 * @param {Error} error - Error object
 */
export const logApiError = (method, url, error) => {
  console.log(`❌ [${getTimestamp()}] API Error: ${method} ${url}`);
  console.log('💥 Error Details:', error);
};

/**
 * Log token refresh events
 * @param {string} event - Event description
 * @param {any} data - Additional data
 */
export const logTokenEvent = (event, data = null) => {
  console.log(`🔑 [${getTimestamp()}] Token Event: ${event}`);
  if (data) {
    console.log('🔧 Token Data:', data);
  }
};
