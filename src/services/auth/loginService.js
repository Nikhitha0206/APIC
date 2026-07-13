import User from '../../models/User.js';
import { comparePassword } from './passwordService.js';
import { generateAccessToken } from './tokenService.js';

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select('+password');

  if (!user) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  if (user.status !== 'ACTIVE') {
    const error = new Error('Your account is not active.');
    error.statusCode = 403;
    throw error;
  }

  const passwordMatches = await comparePassword(password, user.password);

  if (!passwordMatches) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = generateAccessToken(user);

  return {
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
      applicantType: user.applicantType,
      organizationName: user.organizationName,
      district: user.district,
      mustChangePassword: user.mustChangePassword,
    },
    token,
  };
};