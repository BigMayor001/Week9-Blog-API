const { required } = require("joi");
const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: {
    type: String,  
    required: true,
    trim: true,
    minLength: 5,
    maxLength: 100
  },
  content: {
    type: String,
    required: true,
    minLength: 20
  },
  author: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true, // Link to User
  },   
},
  { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);