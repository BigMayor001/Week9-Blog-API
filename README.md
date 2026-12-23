# Week9-Blog-API

# Blog API

A simple Blog API built with **Node.js, Express, MongoDB (Mongoose) and JWT**.

Users can signup / login, then create, read, update, delete and search articles. Only the owner of an article can update or delete it.

---

**Live Base URL:** `https://week8-blog-api-ap96.onrender.com`
**Repo:** https://github.com/BigMayor001/Week9-Blog-API.git

## Features

- User Signup & Login with JWT Authentication
- Protected Routes (401 without token, 403 with wrong user)
- Create, Read, Update, Delete Articles (CRUD)
- Search Articles by keyword
- Input Validation with Joi
- Ownership Check - users can only edit/delete their own articles

## Tech Stack

- **Node.js + Express** - Server / routing
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Joi** - Request validation
- **dotenv** - Environment variables

---

## Project Structure

Week9-Blog-API/
├── src/
│   ├── config/
│   │   ├── env.js          -> checks all required env vars
│   │   └── db.js           -> MongoDB connection (old database/connectDB.js)
│   ├── models/
│   │   ├── User.js
│   │   └── Article.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── articleController.js
│   ├── routes/
│   │   ├── authRoutes.js       -> old routes/user.route.js
│   │   └── articleRoutes.js    -> old routes/article.route.js
│   ├── middlewares/
│   │   ├── logger.js           -> old middlewares/logger.js
│   │   ├── errorHandler.js     -> old middlewares/errorhandler.js
│   │   ├── auth.js             -> protect routes
│   │   └── validate.js
│   ├── services/
│   │   ├── authService.js
│   │   └── articleService.js
│   ├── utils/
│   │   ├── AppError.js
│   │   └── asyncHandler.js
│   ├── validations/
│   │   ├── authValidation.js
│   │   └── articleValidation.js
│   └── app.js              -> Express app only, NO listen here
├── .env
├── .env.example
├── index.js                -> Entry point
├── .gitignore
├── package.json            -> start: node src/app.js
└── README.md

## Installation

```bash
1. Clone repo
git clone https://github.com/BigMayor001/Week9-Blog-API.git
cd Week9-Blog-API
# 2. Install dependencies
npm install

# 3. Create .env file
# Copy .env.example to .env and fill your values

Run Server
# Development (auto-restart on save)
npm run dev

# Production
npm start

API Endpoints
Auth

Method    Endpoint            Auth       Description
POST      /api/auth/signup    No         Register new user
POST      /api/auth/login     No         Login, get JWT token

Sign-Up Body
{
  "name": "Nifemy",
  "email": "nifemy@gmail.com",
  "password": "password123"
}

Login Body
{
  "email": "nifemy@gmail.com",
  "password": "password123"
}

Success Response

{
  "status": "success",
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
  "data": {
    "id": "65...",
    "name": "Nifemy",
    "email": "nifemy@gmail.com"
  }

Articles
All article routes need a token.In Postman: Headers -> Authorization: Bearer <your_token>

Method      Endpoint                         Auth      Description
POST        /api/articles                    Yes       Create article
GET         /api/articles                    Yes       Get all articles
GET         /api/articles/search?q=hello     No        Search by title / content
GET         /api/articles/:id                Yes       Get one article
PUT         /api/articles/:id                Yes       Update own article only
DELETE      /api/articles/:id                Yes       Delete own article only

Create Article Body

{
  "title": "My First Blog Post",
  "content": "This is the content of my blog post, it must be at least 20 characters long."
}

Search Example

GET /api/articles/search?q=blog

Error Response- Not Owner

{
  "status": "fail",
  "message": "You can only update your own article"
}

Testing with Postman
1. POST /api/auth/signup - Create user
2. Copy the token from response
3. POST /api/articles - Add header 
Authorization: Bearer <token>, send title + content
4. GET /api/articles - Same header, see all articles
5. GET /api/articles/search?q=blog - No header needed

Common Errors

Error                             Cause / Fix
Cannot find module                Check file name casing - authController.js not authcontroller.js
Not authorized, no token          You forgot Authorization: Bearer <token> header
Email already in use              That email already signed up - login instead
Article not found                 Wrong :id or article was deleted
Missing required env variables    Check your .env file has PORT, MONGO_URI, JWT_SECRET

Author
Oluwamayowa Sunmmonu