import mongoose from "mongoose";

const facilitySchema = new mongoose.Schema(
  {
    facilityCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    facilityName: {
      type: String,
      required: true,
      trim: true,
    },

    district: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    facilityType: {
      type: String,
      required: true,
      trim: true,
    },

    availableMachines: [
      {
        type: String,
        trim: true,
      },
    ],

    capacity: {
      type: Number,
      default: 0,
    },

    managerName: {
      type: String,
      default: "",
    },

    managerEmail: {
      type: String,
      default: "",
    },

    managerPhone: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

facilitySchema.index({
  district: 1,
  status: 1,
});

const Facility = mongoose.model(
  "Facility",
  facilitySchema
);

export default Facility;