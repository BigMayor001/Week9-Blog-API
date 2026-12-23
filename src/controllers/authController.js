const asyncHandler = require("../utils/asyncHandler");
const authService = require("../services/authService");

// POST /api/auth/signup
const registerUser = asyncHandler(async (req, res) => {
  const result = await authService.signup(req.body);

  res.status(201).json({
    status: "success",
    message: "User registered successfully",
    token: result.token,
    data: result.user,
  });
});

// POST /api/auth/login
const loginUser = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);

  res.status(200).json({
    status: "success",
    message: "Login successful",
    token: result.token,
    data: result.user,
  });
});

module.exports = { 
  registerUser, 
  loginUser 
};


// src/controllers/authController.js - Handles req/res only, calls authService