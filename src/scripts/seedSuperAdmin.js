import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import { USER_ROLES } from "../constants/roles.js";
import { USER_STATUS } from "../constants/userStatus.js";

dotenv.config();

const seedSuperAdmin = async () => {
  try {
    await connectDB();

    const email = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.SUPER_ADMIN_PASSWORD;

    if (
      !process.env.SUPER_ADMIN_NAME ||
      !email ||
      !process.env.SUPER_ADMIN_PHONE ||
      !password
    ) {
      throw new Error(
        "Super Admin environment variables are incomplete."
      );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      if (existingUser.role === USER_ROLES.SUPER_ADMIN) {
        console.log("Super Admin already exists.");
        process.exit(0);
      }

      throw new Error(
        "A non-Super Admin account already exists with this email."
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const superAdmin = await User.create({
      fullName: process.env.SUPER_ADMIN_NAME.trim(),
      email,
      phone: process.env.SUPER_ADMIN_PHONE.trim(),
      password: passwordHash,
      role: USER_ROLES.SUPER_ADMIN,
      status: USER_STATUS.ACTIVE,
      applicantType: null,
      organizationName: "APIC State Administration",
      district: "",
      emailVerified: true,
      mustChangePassword: true,
    });

    console.log("Super Admin created successfully.");
    console.log(`Name: ${superAdmin.fullName}`);
    console.log(`Email: ${superAdmin.email}`);
    console.log(`Role: ${superAdmin.role}`);

    process.exit(0);
  } catch (error) {
    console.error("Super Admin seed failed:");
    console.error(error.message);
    process.exit(1);
  }
};

seedSuperAdmin();