import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export const registerUser = async (userData) => {
  const {
    fullName,
    email,
    phone,
    password,
    applicantType,
    organizationName,
    district,
  } = userData;

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    const error = new Error('An account already exists with this email.');
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await User.create({
    fullName: fullName.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    password: passwordHash,
    applicantType,
    organizationName: organizationName.trim(),
    district: district.trim(),
    role: 'INNOVATOR',
  });

  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
    applicantType: user.applicantType,
    organizationName: user.organizationName,
    district: user.district,
    createdAt: user.createdAt,
  };
};