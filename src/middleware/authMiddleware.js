import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { errorResponse } from "../utils/errorResponse.js";

export const protect = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return errorResponse(
        res,
        "Authentication required. Please provide a valid token.",
        [],
        401
      );
    }

    const token = authorization.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId);

    if (!user) {
      return errorResponse(
        res,
        "The user associated with this token no longer exists.",
        [],
        401
      );
    }

    if (user.status !== "ACTIVE") {
      return errorResponse(
        res,
        "Your account is not active.",
        [],
        403
      );
    }

    req.user = {
      id: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      status: user.status,
    };

    next();
  } catch (error) {
    console.error("JWT verification error:", error.message);
    if (error.name === "TokenExpiredError") {
      return errorResponse(
        res,
        "Your session has expired. Please log in again.",
        [],
        401
      );
    }

    return errorResponse(
      res,
      "Invalid authentication token.",
      [],
      401
    );
  }
};