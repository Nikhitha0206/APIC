import { errorResponse } from "../utils/errorResponse.js";

export const authorize = (...allowedRoles) => {
  return (req, res, next) => {

    if (!req.user) {
      return errorResponse(
        res,
        "Authentication required.",
        [],
        401
      );
    }

    if (!allowedRoles.includes(req.user.role)) {
      return errorResponse(
        res,
        "You don't have permission to perform this action.",
        [],
        403
      );
    }

    next();
  };
};