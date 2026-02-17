const express = require("express");
const router = express.Router();
const rideController = require("../controllers/ride.controller");
const authMiddleware = require("../middleware/auth.middleware");
const validateResult = require("../middleware/validationResult.middleware");
const { rideRequestValidation } = require("../validators/ride.validator");

router.post(
  "/request",
  authMiddleware,
  rideRequestValidation,
  validateResult,
  rideController.requestRide,
);

module.exports = router;
