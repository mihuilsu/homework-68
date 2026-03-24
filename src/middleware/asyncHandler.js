/**
 * Wraps async route handlers to automatically forward errors to Express
 * error-handling middleware, eliminating repetitive try/catch blocks.
 *
 * @param {Function} fn - Async route handler
 */
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
