import { ApiError } from "../utils/apiError.js";

export const errorMiddleware = (err, req, res, next) => {
  console.log(err);
  const { message, statusCode } = err;
  if (err instanceof ApiError) {
    return res.status(statusCode).json({
      success: false,
      error: message,
    });
  }

  return res.status(500).json({
    success: false,
    error: message,
  });
};
