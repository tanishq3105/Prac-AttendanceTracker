import { ApiError } from "../utils/apiError.js";
import { verifyJwt } from "../utils/verifyJwt.js";

export const authMiddleware = (req, res, next) => {
  const auth = req.get("Authorization");

  if (!auth) {
    throw new ApiError(false, "Unauthorized, token missing or invalid", 401);
  }
  const token = auth.split(" ")[1];
  const decoded = verifyJwt(token);
  if (!decoded) {
    throw new ApiError(false, "Unauthorized, token missing or invalid", 401);
  }
  req.userId = decoded._id;
  req.role = decoded.role;
  next();
};
