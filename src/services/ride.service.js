const pool = require("../config/db");
const AppError = require("../utils/AppError");

exports.findNearbyDrivers = async (
  user_id,
  pickup_lat,
  pickup_lng,
  radius_km
) => {
  
  const userCheck = await pool.query(
    "SELECT id FROM users WHERE id = $1",
    [user_id]
  );

  if (userCheck.rows.length === 0) {
    throw new AppError("User not found", 404);
  }

  
  const query = `
    SELECT *
    FROM (
        SELECT 
            d.id AS driver_id,
            c.model AS car_model,
            d.current_lat,
            d.current_lng,
            ROUND(
                (
                    6371 * acos(
                        cos(radians($1)) * 
                        cos(radians(d.current_lat)) *
                        cos(radians(d.current_lng) - radians($2)) +
                        sin(radians($1)) *
                        sin(radians(d.current_lat))
                    )
                )::numeric, 2
            ) AS distance_km
        FROM drivers d
        JOIN cars c ON c.driver_id = d.id
        WHERE d.is_available = TRUE
    ) AS sub
    WHERE distance_km <= $3
    ORDER BY distance_km ASC;
  `;

  const values = [pickup_lat, pickup_lng, radius_km];

  const result = await pool.query(query, values);

  
  return result.rows.map((driver) => ({
    driver_id: driver.driver_id,
    car_model: driver.car_model,
    distance_km: parseFloat(driver.distance_km),
    location: {
      lat: driver.current_lat,
      lng: driver.current_lng,
    },
  }));
};
