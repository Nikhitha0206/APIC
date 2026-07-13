import validator from "validator";
import { errorResponse } from "../utils/errorResponse.js";

export const validateFacility = (req, res, next) => {
  const {
    facilityCode,
    facilityName,
    district,
    address,
    facilityType,
    availableMachines,
    capacity,
    managerEmail,
    managerPhone,
  } = req.body;

  const errors = [];

  if (!facilityCode || facilityCode.trim() === "") {
    errors.push("Facility code is required.");
  }

  if (!facilityName || facilityName.trim().length < 3) {
    errors.push("Facility name must contain at least 3 characters.");
  }

  if (!district || district.trim() === "") {
    errors.push("District is required.");
  }

  if (!address || address.trim() === "") {
    errors.push("Address is required.");
  }

  if (!facilityType || facilityType.trim() === "") {
    errors.push("Facility type is required.");
  }

  if (
    !Array.isArray(availableMachines) ||
    availableMachines.length === 0
  ) {
    errors.push("At least one machine is required.");
  }

  if (
    capacity === undefined ||
    capacity === null ||
    Number(capacity) <= 0
  ) {
    errors.push("Capacity must be greater than zero.");
  }

  if (
    managerEmail &&
    !validator.isEmail(managerEmail)
  ) {
    errors.push("Manager email is invalid.");
  }

  if (
    managerPhone &&
    !validator.isMobilePhone(managerPhone, "en-IN")
  ) {
    errors.push("Manager phone number is invalid.");
  }

  if (errors.length > 0) {
    return errorResponse(
      res,
      "Validation failed.",
      errors,
      400
    );
  }

  next();
};