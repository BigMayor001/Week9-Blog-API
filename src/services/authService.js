const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const env = require("../config/env");
const AppError = require("../utils/AppError");

// Helper: create JWT token
const signToken = (id) => jwt.sign({ id }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

// SIGNUP: check email -> hash password -> save user -> return token
const signup = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError("Email already in use", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return {
    token: signToken(user._id),
    user: {
       id: user._id,
        name: user.name, 
        email: user.email 
      },
  };
};
 
// LOGIN: find user -> compare password -> return token
const login = async ({ email, password }) => {  // .select("+password") because User model hides password by default
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isCorrect = await bcrypt.compare(password, user.password);
  if (!isCorrect) {
    throw new AppError("Invalid email or password", 401);
  }
  return {
    token: signToken(user._id),
    user: { id: user._id, name: user.name, email: user.email },
  };
};

module.exports = { 
  signup, 
  login
 };

 // src/services/authService.js - Business logic for auth: hashing, token, DB