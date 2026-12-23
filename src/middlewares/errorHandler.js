const env = require("../config/env");

module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: err.status || "error",
    message: err.message || "Internal Server Error",
    // Show stack only in development
    ...(env.nodeEnv === "development" && { stack: err.stack }),
  });
};


// src/middlewares/errorHandler.js - Global error handler (must be last in app.js)