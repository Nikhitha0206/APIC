import mongoose from "mongoose";
import Facility from "../../models/Facility.js";

export const updateFacility = async (facilityId, updateData) => {
  if (!mongoose.Types.ObjectId.isValid(facilityId)) {
    const error = new Error("Invalid facility ID.");
    error.statusCode = 400;
    throw error;
  }

  const facility = await Facility.findById(facilityId);

  if (!facility) {
    const error = new Error("Facility not found.");
    error.statusCode = 404;
    throw error;
  }

  if (
    updateData.facilityCode &&
    updateData.facilityCode.trim().toUpperCase() !== facility.facilityCode
  ) {
    const existingFacility = await Facility.findOne({
      facilityCode: updateData.facilityCode.trim().toUpperCase(),
      _id: { $ne: facilityId },
    });

    if (existingFacility) {
      const error = new Error("Facility code already exists.");
      error.statusCode = 409;
      throw error;
    }
  }

  const allowedFields = [
    "facilityCode",
    "facilityName",
    "district",
    "address",
    "facilityType",
    "availableMachines",
    "capacity",
    "managerName",
    "managerEmail",
    "managerPhone",
  ];

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      facility[field] = updateData[field];
    }
  });

  await facility.save();

  return facility;
};