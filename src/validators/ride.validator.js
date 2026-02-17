const { body } = require("express-validator");

exports.rideRequestValidation = [
  body("user_id")
    .notEmpty().withMessage("user_id is required")
    .isInt().withMessage("user_id must be an integer"),

  body("pickup_lat")
    .notEmpty().withMessage("pickup_lat is required")
    .isFloat().withMessage("pickup_lat must be a number"),

  body("pickup_lng")
    .notEmpty().withMessage("pickup_lng is required")
    .isFloat().withMessage("pickup_lng must be a number"),

  body("radius_km")
    .notEmpty().withMessage("radius_km is required")
    .isFloat({ gt: 0 }).withMessage("radius_km must be greater than 0"),
];
