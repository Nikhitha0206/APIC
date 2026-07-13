import validator from "validator";
import { errorResponse } from "../utils/errorResponse.js";

export const validateCreateAdmin = (req, res, next) => {
  const {
    fullName,
    email,
    phone,
    password,
    organizationName,
    district,
  } = req.body;

  const errors = [];

  if (!fullName || fullName.trim().length < 2) {
    errors.push("Full name must contain at least 2 characters.");
  }

  if (!email) {
    errors.push("Email is required.");
  } else if (!validator.isEmail(email)) {
    errors.push("Please enter a valid email address.");
  }

  if (!phone) {
    errors.push("Phone number is required.");
  } else if (!validator.isMobilePhone(phone, "en-IN")) {
    errors.push("Please enter a valid Indian mobile number.");
  }

  if (!password) {
    errors.push("Temporary password is required.");
  } else if (
    !validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    errors.push(
      "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character."
    );
  }

  if (!organizationName || organizationName.trim().length < 2) {
    errors.push("Organization name is required.");
  }

  if (!district) {
    errors.push("District is required.");
  }

  if (errors.length > 0) {
    return errorResponse(res, "Validation failed", errors, 400);
  }

  next();
};