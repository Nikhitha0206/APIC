import mongoose from "mongoose";
import { errorResponse } from "../utils/errorResponse.js";

export const validateAssignFacility = (req, res, next) => {
  const { facilityId } = req.body;
  const errors = [];

  if (!facilityId) {
    errors.push("Facility ID is required.");
  } else if (!mongoose.Types.ObjectId.isValid(facilityId)) {
    errors.push("Invalid facility ID.");
  }

  if (errors.length > 0) {
    return errorResponse(
      res,
      "Validation failed",
      errors,
      400
    );
  }

  next();
};