import User from "../models/User.js";
import { USER_ROLES } from "../constants/roles.js";
import { USER_STATUS } from "../constants/userStatus.js";
import { hashPassword } from "./auth/passwordService.js";

export const createAdminUser = async ({
  fullName,
  email,
  phone,
  password,
  organizationName,
  district,
}) => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    const error = new Error("An account already exists with this email.");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await hashPassword(password);

  const admin = await User.create({
    fullName: fullName.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    password: passwordHash,
    role: USER_ROLES.APIC_ADMIN,
    status: USER_STATUS.ACTIVE,
    applicantType: null,
    organizationName: organizationName?.trim() || "APIC",
    district: district?.trim() || "",
    emailVerified: true,
    mustChangePassword: true,
  });

  return {
    id: admin._id,
    fullName: admin.fullName,
    email: admin.email,
    phone: admin.phone,
    role: admin.role,
    status: admin.status,
    organizationName: admin.organizationName,
    district: admin.district,
    mustChangePassword: admin.mustChangePassword,
    createdAt: admin.createdAt,
  };
};
