import validator from "validator";
import { errorResponse } from "../utils/errorResponse.js";

export const validateSignup = (req, res, next) => {
  const {
    fullName,
    email,
    phone,
    password,
    applicantType,
    organizationName,
    district,
  } = req.body;

  const errors = [];

  // Full Name
  if (!fullName || fullName.trim().length < 2) {
    errors.push("Full name must contain at least 2 characters.");
  }

  // Email
  if (!email) {
    errors.push("Email is required.");
  } else if (!validator.isEmail(email)) {
    errors.push("Please enter a valid email address.");
  }

  // Phone
  if (!phone) {
    errors.push("Phone number is required.");
  } else if (!validator.isMobilePhone(phone, "en-IN")) {
    errors.push("Please enter a valid Indian mobile number.");
  }

  // Password
  if (!password) {
    errors.push("Password is required.");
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

  // Applicant Type
  if (!applicantType) {
    errors.push("Applicant type is required.");
  }

  // Organization
  if (!organizationName || organizationName.trim().length < 2) {
    errors.push("Organization name is required.");
  }

  // District
  if (!district) {
    errors.push("District is required.");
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
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email) {
    errors.push("Email is required.");
  } else if (!validator.isEmail(email)) {
    errors.push("Please enter a valid email address.");
  }

  if (!password) {
    errors.push("Password is required.");
  }

  if (errors.length > 0) {
    return errorResponse(res, "Validation failed", errors, 400);
  }

  next();
};