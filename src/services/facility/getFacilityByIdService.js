import mongoose from "mongoose";
import Facility from "../../models/Facility.js";

export const getFacilityById = async (facilityId) => {
  if (!mongoose.Types.ObjectId.isValid(facilityId)) {
    const error = new Error("Invalid facility ID.");
    error.statusCode = 400;
    throw error;
  }

  const facility = await Facility.findById(facilityId).lean();

  if (!facility) {
    const error = new Error("Facility not found.");
    error.statusCode = 404;
    throw error;
  }

  return facility;
};