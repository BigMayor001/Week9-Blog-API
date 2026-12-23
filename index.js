// index.js - Entry point: loads config, connects DB, starts server

require("dotenv").config();

const app = require("./src/app");
const env = require("./src/config/env");
const connectDB = require("./src/config/db.js");

// Connect to MongoDB first
connectDB();

// Start listening on PORT from .env
app.listen(env.port, () => {
  console.log(`Server is running on port ${env.port}`);
});