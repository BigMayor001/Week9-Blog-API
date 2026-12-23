const Joi = require("joi");

// POST /api/auth/signup
const signupSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().trim(),
  email: Joi.string().email().required().lowercase().trim(),
  password: Joi.string().min(8).max(100).required(),
});

// POST /api/auth/login
const loginSchema = Joi.object({
  email: Joi.string().email().required().lowercase().trim(),
  password: Joi.string().required(),  // No min here - old passwords may be short
});

module.exports = { 
    signupSchema, 
    loginSchema 
};