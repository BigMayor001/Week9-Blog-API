// src/app.js - Creates Express app, mounts routes, handles 404 + errors
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const articleRoutes = require("./routes/articleRoutes");
const errorHandler = require("./middlewares/errorHandler");
const AppError = require("./utils/AppError");

const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Routes - base URLs
app.use("/api/auth", authRoutes); // -> /api/auth/signup, /api/auth/login
app.use("/api/articles", articleRoutes); // -> /api/articles, /api/articles/:id

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to Blog API - Server is running",
  });
});


// 404 - for any route not found
// 👈 Use app.use, NOT app.all("*") - Express 5 no accept "*" again
app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});

// Global error handler - must be last
app.use(errorHandler);

module.exports = app;