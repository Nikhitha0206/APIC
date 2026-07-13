import mongoose from "mongoose";
import PrototypeRequest from "../../models/PrototypeRequest.js";
import Facility from "../../models/Facility.js";
import { createTimelineEntry } from "./createTimelineEntryService.js";
import { PROTOTYPE_STATUS } from "../../constants/prototypeStatus.js";

export const assignFacilityToPrototype = async (
  prototypeId,
  facilityId,
  loggedInUser
) => {
  if (!mongoose.Types.ObjectId.isValid(prototypeId)) {
    const error = new Error("Invalid prototype ID.");
    error.statusCode = 400;
    throw error;
  }

  if (!mongoose.Types.ObjectId.isValid(facilityId)) {
    const error = new Error("Invalid facility ID.");
    error.statusCode = 400;
    throw error;
  }

  const prototype = await PrototypeRequest.findById(prototypeId);

  if (!prototype) {
    const error = new Error("Prototype request not found.");
    error.statusCode = 404;
    throw error;
  }

  if (prototype.status !== PROTOTYPE_STATUS.APPROVED) {
    const error = new Error(
      "Facility can be assigned only to an approved prototype."
    );
    error.statusCode = 409;
    throw error;
  }

  const facility = await Facility.findById(facilityId);

  if (!facility) {
    const error = new Error("Facility not found.");
    error.statusCode = 404;
    throw error;
  }

  if (facility.status !== "ACTIVE") {
    const error = new Error("Only an active facility can be assigned.");
    error.statusCode = 409;
    throw error;
  }

  prototype.assignedFacility = facility._id;
  prototype.status = PROTOTYPE_STATUS.FACILITY_ASSIGNED;
  prototype.currentStage = PROTOTYPE_STATUS.FACILITY_ASSIGNED;
  prototype.progress = 40;

  await prototype.save();

  await createTimelineEntry({
    prototypeId: prototype._id,
    status: PROTOTYPE_STATUS.FACILITY_ASSIGNED,
    remarks: `Assigned to ${facility.facilityName}.`,
    changedBy: loggedInUser.id,
    changedByRole: loggedInUser.role,
    metadata: {
      facilityId: facility._id,
      facilityCode: facility.facilityCode,
      facilityName: facility.facilityName,
    },
  });

  return await PrototypeRequest.findById(prototype._id)
    .populate(
      "assignedFacility",
      "facilityCode facilityName district facilityType status"
    )
    .lean();
};