// src/middlewares/auth.js - Protect: checks JWT token
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const AppError = require("../utils/AppError");
const User = require("../models/User");

// 👈 MUST be async because we use await inside
const protect = async (req, res, next) => {
  try {
    // 1. Check header: must be "Authorization: Bearer <token>"
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Not authorized, no token", 401);
    }

    // 2. Remove "Bearer " to get only token
    const token = authHeader.split(" ")[1];

    // 3. Verify token with our secret
    const decoded = jwt.verify(token, env.jwtSecret);

    // 4. Find user, attach to req so controller knows who is logged in
    req.user = await User.findById(decoded.id);
    if (!req.user) {
      throw new AppError("User not found", 401);
    }

    // 5. Allow to enter
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { protect };


// src/middlewares/auth.js - Protect: checks JWT token

