const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const {
  registerValidation,
  loginValidation,
} = require("../validators/auth.validator");
const validateResult = require("../middleware/validationResult.middleware");

router.post("/register", registerValidation, validateResult, authController.register);
router.post("/login", loginValidation, validateResult, authController.login);

module.exports = router;