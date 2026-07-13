import mongoose from 'mongoose';
import { USER_ROLES } from '../constants/roles.js';
import { USER_STATUS } from '../constants/userStatus.js';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must contain at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must contain at least 8 characters'],
      select: false,
    },

    role: {
      type: String,
      enum: Object.values(USER_ROLES),
      default: USER_ROLES.INNOVATOR,
    },

    status: {
      type: String,
      enum: Object.values(USER_STATUS),
      default: USER_STATUS.ACTIVE,
    },

    applicantType: {
      type: String,
      enum: [
        'STUDENT',
        'STARTUP',
        'MSME',
        'RESEARCHER',
        'INSTITUTION',
        'INDUSTRY',
      ],
      default: null,
    },

    organizationName: {
      type: String,
      trim: true,
      default: '',
    },

    district: {
      type: String,
      trim: true,
      default: '',
    },

    profileImage: {
      type: String,
      default: '',
    },

    emailVerified: {
      type: Boolean,
      default: false,
    },

    mustChangePassword: {
      type: Boolean,
      default: false,
    },

    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

//userSchema.index({ email: 1 }, { unique: true });

const User = mongoose.model('User', userSchema);

export default User;