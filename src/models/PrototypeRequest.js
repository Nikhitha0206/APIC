import mongoose from "mongoose";
import { PROTOTYPE_STATUS } from "../constants/prototypeStatus.js";
import { PROTOTYPE_CATEGORIES } from "../constants/prototypeCategories.js";
import { DEVELOPMENT_STAGES } from "../constants/developmentStages.js";

const attachmentSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
      trim: true,
    },
    originalName: {
      type: String,
      required: true,
      trim: true,
    },
    mimeType: {
      type: String,
      required: true,
      trim: true,
    },
    size: {
      type: Number,
      required: true,
      min: 0,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  }
);

const prototypeRequestSchema = new mongoose.Schema(
  {
    requestCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    innovatorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    projectTitle: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      minlength: [3, "Project title must contain at least 3 characters"],
      maxlength: [150, "Project title cannot exceed 150 characters"],
    },

    category: {
      type: String,
      enum: Object.values(PROTOTYPE_CATEGORIES),
      required: [true, "Prototype category is required"],
    },

    problemStatement: {
      type: String,
      required: [true, "Problem statement is required"],
      trim: true,
      minlength: [
        20,
        "Problem statement must contain at least 20 characters",
      ],
      maxlength: [
        3000,
        "Problem statement cannot exceed 3000 characters",
      ],
    },

    proposedSolution: {
      type: String,
      required: [true, "Proposed solution is required"],
      trim: true,
      minlength: [
        20,
        "Proposed solution must contain at least 20 characters",
      ],
      maxlength: [
        3000,
        "Proposed solution cannot exceed 3000 characters",
      ],
    },

    expectedOutcome: {
      type: String,
      trim: true,
      maxlength: [1500, "Expected outcome cannot exceed 1500 characters"],
      default: "",
    },

    currentDevelopmentStage: {
      type: String,
      enum: Object.values(DEVELOPMENT_STAGES),
      required: [true, "Current development stage is required"],
    },

    supportRequired: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "Select at least one support type",
      },
    },

    preferredDistrict: {
      type: String,
      required: [true, "Preferred district is required"],
      trim: true,
    },

    expectedTimeline: {
      type: String,
      trim: true,
      default: "",
    },

    budgetRange: {
      type: String,
      trim: true,
      default: "",
    },

    attachments: {
      type: [attachmentSchema],
      default: [],
    },

    status: {
      type: String,
      enum: Object.values(PROTOTYPE_STATUS),
      default: PROTOTYPE_STATUS.SUBMITTED,
      index: true,
    },

    currentStage: {
      type: String,
      enum: Object.values(PROTOTYPE_STATUS),
      default: PROTOTYPE_STATUS.SUBMITTED,
    },

    progress: {
      type: Number,
      default: 10,
      min: 0,
      max: 100,
    },

    assignedFacility: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Facility",
      default: null,
    },

    assignedExpert: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    adminRemarks: {
      type: String,
      trim: true,
      default: "",
    },

    rejectionReason: {
      type: String,
      trim: true,
      default: "",
    },

    submittedAt: {
      type: Date,
      default: Date.now,
    },

    approvedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

prototypeRequestSchema.index({
  innovatorId: 1,
  createdAt: -1,
});

prototypeRequestSchema.index({
  status: 1,
  createdAt: -1,
});

const PrototypeRequest = mongoose.model(
  "PrototypeRequest",
  prototypeRequestSchema
);

export default PrototypeRequest;