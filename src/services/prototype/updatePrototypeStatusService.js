import PrototypeRequest from "../../models/PrototypeRequest.js";
import { createTimelineEntry } from "./createTimelineEntryService.js";
import { PROTOTYPE_STATUS } from "../../constants/prototypeStatus.js";

export const updatePrototypeStatus = async (
  prototypeId,
  body,
  loggedInUser
) => {

  const prototype = await PrototypeRequest.findById(prototypeId);

  if (!prototype) {
    const error = new Error("Prototype request not found.");
    error.statusCode = 404;
    throw error;
  }

  prototype.status = body.status;
  prototype.currentStage = body.status;
  prototype.adminRemarks = body.adminRemarks || "";

  if (body.status === PROTOTYPE_STATUS.APPROVED) {
    prototype.progress = 25;
    prototype.approvedAt = new Date();
  }

  if (body.status === PROTOTYPE_STATUS.REJECTED) {
    prototype.rejectionReason =
      body.rejectionReason || "";
  }

  await prototype.save();

  await createTimelineEntry({
    prototypeId: prototype._id,
    status: body.status,
    remarks: body.adminRemarks || "",
    changedBy: loggedInUser.id,
    changedByRole: loggedInUser.role,
  });

  return prototype;
};