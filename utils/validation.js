const { body } = require("express-validator");

// Register validation
const registerValidation = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

// Login validation
const loginValidation = [
  body("email").isEmail(),
  body("password").notEmpty(),
];

module.exports = {
  registerValidation,
  loginValidation,
};