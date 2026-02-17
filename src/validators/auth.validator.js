const { body } = require("express-validator");

exports.registerValidation = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 3 }).withMessage("Name must be at least 3 characters"),

  body("phone")
    .notEmpty().withMessage("Phone is required")
    .matches(/^[0-9]{10,15}$/)
    .withMessage("Phone must be valid (10-15 digits)"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

exports.loginValidation = [
  body("phone")
    .notEmpty().withMessage("Phone is required"),

  body("password")
    .notEmpty().withMessage("Password is required"),
];
