const express = require("express");
const router = express.Router();

const { protect } = require("../middlewares/auth");
const validate = require("../middlewares/validate");
const articleController = require("../controllers/articleController");
const { createArticleSchema, updateArticleSchema } = require("../validations/articleValidation");

// SEARCH must come BEFORE /:id, else Express thinks "search" is an id
router.get("/search", articleController.searchArticles);

// POST /api/articles - protect first, then validate, then controller
router.post("/", protect, validate(createArticleSchema), articleController.postArticle);

// GET /api/articles
router.get("/", protect, articleController.getAllArticle);

// GET /api/articles/:id
router.get("/:id", protect, articleController.getArticleById);

// PUT /api/articles/:id - protect first, then validate
router.put("/:id", protect, validate(updateArticleSchema), articleController.updateArticleById);

// DELETE /api/articles/:id
router.delete("/:id", protect, articleController.deleteArticleById);

module.exports = router;