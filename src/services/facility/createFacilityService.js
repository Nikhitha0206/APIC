import Facility from "../../models/Facility.js";

export const createFacility = async (facilityData) => {
  const exists = await Facility.findOne({
    facilityCode: facilityData.facilityCode,
  });

  if (exists) {
    const error = new Error(
      "Facility code already exists."
    );
    error.statusCode = 409;
    throw error;
  }

  return await Facility.create(facilityData);
};