const rideService = require("../services/ride.service");
const AppError = require("../utils/AppError");

exports.requestRide = async (req, res, next) => {
  try {
    const { user_id, pickup_lat, pickup_lng, radius_km } = req.body;


    if (req.user.user_id !== user_id) {
        throw new AppError("Unauthorized user", 403);
    }

    const result = await rideService.findNearbyDrivers(
      user_id,
      pickup_lat,
      pickup_lng,
      radius_km
    );

    return res.status(200).json({
      success: true,
      available_drivers: result,
    });

  } catch (error) {
    next(error);
  }
};
