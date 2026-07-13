import PrototypeTimeline from "../../models/PrototypeTimeline.js";

export const createTimelineEntry = async ({
  prototypeId,
  status,
  remarks = "",
  changedBy,
  changedByRole,
  metadata = {},
}) => {
  return await PrototypeTimeline.create({
    prototypeId,
    status,
    remarks,
    changedBy,
    changedByRole,
    metadata,
  });
};