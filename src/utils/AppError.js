class AppError extends Error {
  constructor(message, statusCode) {
    super();

    this.statusCode = statusCode || 500;
    this.status = `${this.statusCode}`.startsWith("4") ? "fail" : "error";
    this.isOperational = true;

    
    if (Array.isArray(message)) {
      this.message = "Validation Error";
      this.errors = message; 
    } else {
      this.message = message;
      this.errors = null;
    }

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;