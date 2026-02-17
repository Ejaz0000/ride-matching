module.exports = (err, req, res, next) => {
  console.error(err);

  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors || null, 
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong",
  });
};