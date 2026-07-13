import Facility from "../../models/Facility.js";

export const getFacilities = async () => {
  return await Facility.find({
    status: "ACTIVE",
  })
    .sort({
      facilityName: 1,
    })
    .lean();
};