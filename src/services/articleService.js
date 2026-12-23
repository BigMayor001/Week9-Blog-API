const ArticleModel = require("../models/Article");
const AppError = require("../utils/AppError");

// CREATE
const createArticle = async ({ title, content, authorId }) => {
  const article = await ArticleModel.create({
    title,
    content,
    author: authorId,
  });
  return article;
};

// GET ALL
const getAllArticles = async () => {
  return ArticleModel.find().populate("author", "name email").sort({ createdAt: -1 });
};

// GET ONE
const getArticleById = async (id) => {
  const article = await ArticleModel.findById(id).populate("author", "name email");
  if (!article) {
    throw new AppError("Article not found", 404);
  }
  return article;
};

// SEARCH
const searchArticles = async (q) => {
  if (!q) {
    throw new AppError("Please provide a search keyword", 400);
  }
  return ArticleModel.find({
    $or: [
      { title: { $regex: q, $options: "i" } },
      { content: { $regex: q, $options: "i" } },
    ],
  }).populate("author", "name email");
};

// UPDATE - only the owner fit update
const updateArticleById = async (id, data, userId) => {
  const article = await ArticleModel.findById(id);
  if (!article) {
    throw new AppError("Article not found", 404);
  }

  if (article.author.toString() !== userId.toString()) {
    throw new AppError("You can only update your own article", 403);
  }

  Object.assign(article, data);
  await article.save();
  return article;
};

// DELETE - only the owner fit delete
const deleteArticleById = async (id, userId) => {
  const article = await ArticleModel.findById(id);
  if (!article) {
    throw new AppError("Article not found", 404);
  }

  if (article.author.toString() !== userId.toString()) {
    throw new AppError("You can only delete your own article", 403);
  }

  await article.deleteOne();
  return article;
};

module.exports = {
  createArticle,
  getAllArticles,
  getArticleById,
  searchArticles,
  updateArticleById,
  deleteArticleById,
};