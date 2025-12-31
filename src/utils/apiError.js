class ApiError {
  constructor(success = false, message = "Error message", statusCode = 500) {
    this.success = Boolean(success);
    this.message = String(message);
    this.statusCode = statusCode;
  }
}

export { ApiError };
