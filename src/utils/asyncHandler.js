module.exports = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};


// src/utils/asyncHandler.js - Catches async errors, sends to errorHandler
// Use it to avoid try/catch in every controller