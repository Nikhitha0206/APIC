import { createAdminUser } from "../services/adminService.js";
import { successResponse } from "../utils/successResponse.js";
import { errorResponse } from "../utils/errorResponse.js";

export const createAdmin = async (req, res) => {
  try {
    const admin = await createAdminUser(req.body);

    return successResponse(
      res,
      "APIC Admin created successfully",
      admin,
      201
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to create APIC Admin",
      [],
      error.statusCode || 500
    );
  }
};