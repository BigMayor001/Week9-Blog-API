require("dotenv").config();

const requiredVars = ["PORT", "MONGO_URI", "JWT_SECRET"];

const missing = requiredVars.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`Missing required env variables: ${missing.join(", ")}`);
  console.error("Check your .env file. See .env.example");
  process.exit(1);
}

module.exports = {
  port: process.env.PORT,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  nodeEnv: process.env.NODE_ENV || "development",
};