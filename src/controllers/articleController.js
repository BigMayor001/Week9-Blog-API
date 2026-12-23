const asyncHandler = require("../utils/asyncHandler");
const articleService = require("../services/articleService");

// POST /api/articles - req.user comes from protect middleware
const postArticle = asyncHandler(async (req, res) => {
  const article = await articleService.createArticle({
    ...req.body,
    authorId: req.user.id, // Author = logged-in user, not from body
  });
  res.status(201).json({ status: "success", message: "Article created successfully", data: article });
});

// GET /api/articles/search?q=...
const searchArticles = asyncHandler(async (req, res) => {
  const articles = await articleService.searchArticles(req.query.q);
  res.status(200).json({
    status: "success",
    message: `Search result for "${req.query.q}"`,
    count: articles.length,
    data: articles,
  });
});

// GET /api/articles
const getAllArticle = asyncHandler(async (req, res) => {
  const articles = await articleService.getAllArticles();
  res.status(200).json({ status: "success", message: "Articles retrieved successfully", data: articles });
});

// GET /api/articles/:id
const getArticleById = asyncHandler(async (req, res) => {
  const article = await articleService.getArticleById(req.params.id);
  res.status(200).json({ status: "success", message: "Article retrieved successfully", data: article });
});

// PUT /api/articles/:id
const updateArticleById = asyncHandler(async (req, res) => {
  const article = await articleService.updateArticleById(req.params.id, req.body, req.user.id);
  res.status(200).json({ status: "success", message: "Article updated successfully", data: article });
});

// DELETE /api/articles/:id
const deleteArticleById = asyncHandler(async (req, res) => {
  const article = await articleService.deleteArticleById(req.params.id, req.user.id);
  res.status(200).json({ status: "success", message: "Article deleted successfully", data: article });
});

module.exports = {
  postArticle,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
  searchArticles,
};


// src/controllers/articleController.js - Handles req/res only, calls articleService