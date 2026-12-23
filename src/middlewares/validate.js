module.exports = (schema) => (req, res, next) => {  // abortEarly:false = show ALL validation errors at once
  const { error, value } = schema.validate(req.body, { abortEarly: false });

      if (error) { 
    return res.status(400).json({
      status: "fail",
      message: error.details.map((d) => d.message).join(", "),
    });
  }

  req.body = value; // use the cleaned / trimmed data
  next();
};


// src/middlewares/validate.js - Generic Joi validator
// Usage: router.post("