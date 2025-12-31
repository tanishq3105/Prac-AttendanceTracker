import jwt from "jsonwebtoken";
export const verifyJwt = (token) => {
  try {
    return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  } catch {
    return null;
  }
};
