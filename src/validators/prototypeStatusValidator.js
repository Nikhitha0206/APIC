import { errorResponse } from "../utils/errorResponse.js";
import { PROTOTYPE_STATUS } from "../constants/prototypeStatus.js";

const ALLOWED_STATUS = [
  PROTOTYPE_STATUS.UNDER_REVIEW,
  PROTOTYPE_STATUS.APPROVED,
  PROTOTYPE_STATUS.REJECTED,
];

export const validatePrototypeStatusUpdate = (req, res, next) => {
  const { status, adminRemarks, rejectionReason } = req.body;

  const errors = [];

  if (!status) {
    errors.push("Status is required.");
  } else if (!ALLOWED_STATUS.includes(status)) {
    errors.push("Invalid status.");
  }

  if (
    adminRemarks &&
    adminRemarks.length > 1000
  ) {
    errors.push("Admin remarks cannot exceed 1000 characters.");
  }

  if (
    status === PROTOTYPE_STATUS.REJECTED &&
    (!rejectionReason || rejectionReason.trim() === "")
  ) {
    errors.push("Rejection reason is required.");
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