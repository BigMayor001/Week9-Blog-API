const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },

 email:{
        type: String,
        required: true,
        unique: true
        
    },

     password:{
        type: String,
        required: true,
        select: false // select:false = don't return password by default
    
    },
}, 
{timestamps: true } // Adds createdAt + updatedAt
);

module.exports = mongoose.model("User", userSchema);