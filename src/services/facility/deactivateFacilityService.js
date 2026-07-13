import mongoose from "mongoose";
import Facility from "../../models/Facility.js";

export const deactivateFacility = async (facilityId) => {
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

  if (facility.status === "INACTIVE") {
    const error = new Error("Facility is already inactive.");
    error.statusCode = 409;
    throw error;
  }

  facility.status = "INACTIVE";
  await facility.save();

  return facility;
};