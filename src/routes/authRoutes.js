const express = require("express");
const router = express.Router();

const validate = require("../middlewares/validate");
const { signupSchema, loginSchema } = require("../validations/authValidation");
const { registerUser, loginUser } = require("../controllers/authController");

// POST /api/auth/signup - validate first, then controller
router.post("/signup", validate(signupSchema), registerUser);

// POST /api/auth/login
router.post("/login", validate(loginSchema), loginUser);

module.exports = router;


// src/routes/authRoutes.js - Auth routes: NO protect here, user has no token yet
