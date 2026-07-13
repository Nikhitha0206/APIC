import { registerUser } from "../services/authService.js";
import { loginUser } from "../services/auth/loginService.js";
import { successResponse } from "../utils/successResponse.js";
import { errorResponse } from "../utils/errorResponse.js";

export const signup = async (req, res) => {
  try {
    const user = await registerUser(req.body);

    return successResponse(
      res,
      "User registered successfully",
      user,
      201
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to register user",
      [],
      error.statusCode || 500
    );
  }
};

export const login = async (req, res) => {
  try {
    const result = await loginUser(req.body);

    return successResponse(
      res,
      "Login successful",
      result,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to login",
      [],
      error.statusCode || 500
    );
  }
};
export const getCurrentUser = async (req, res) => {
  return successResponse(
    res,
    "Current user retrieved successfully",
    req.user,
    200
  );
};