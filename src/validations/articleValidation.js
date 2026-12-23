const Joi = require("joi");

// POST /api/articles - all required
const createArticleSchema = Joi.object({
  title: Joi.string().min(5).max(200).required().trim(),
  content: Joi.string().min(20).required(),
});

// PUT /api/articles/:id - all optional, but must send at least 1 field
const updateArticleSchema = Joi.object({
  title: Joi.string().min(5).max(200).trim(),
  content: Joi.string().min(20).trim(),
}).min(1);

module.exports = { 
    createArticleSchema, 
    updateArticleSchema
 };