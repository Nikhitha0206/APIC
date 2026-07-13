import mongoose from "mongoose";
import { PROTOTYPE_STATUS } from "../constants/prototypeStatus.js";
import { USER_ROLES } from "../constants/roles.js";

const prototypeTimelineSchema = new mongoose.Schema(
  {
    prototypeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PrototypeRequest",
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: Object.values(PROTOTYPE_STATUS),
      required: true,
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    changedByRole: {
      type: String,
      enum: Object.values(USER_ROLES),
      required: true,
    },

    metadata: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

prototypeTimelineSchema.index({
  prototypeId: 1,
  createdAt: 1,
});

const PrototypeTimeline = mongoose.model(
  "PrototypeTimeline",
  prototypeTimelineSchema
);

export default PrototypeTimeline;