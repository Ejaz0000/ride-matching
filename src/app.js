const express = require("express");
const authRoutes = require("./routes/auth.routes");
const rideRoutes = require("./routes/ride.routes");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Ride Matching API Running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/ride", rideRoutes);

app.use(errorMiddleware);

module.exports = app;