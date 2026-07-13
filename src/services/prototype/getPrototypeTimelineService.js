import PrototypeTimeline from "../../models/PrototypeTimeline.js";
import PrototypeRequest from "../../models/PrototypeRequest.js";
import { USER_ROLES } from "../../constants/roles.js";

export const getPrototypeTimeline = async (
  prototypeId,
  loggedInUser
) => {
  const prototype = await PrototypeRequest.findById(prototypeId).lean();

  if (!prototype) {
    const error = new Error("Prototype request not found.");
    error.statusCode = 404;
    throw error;
  }

  if (
    loggedInUser.role === USER_ROLES.INNOVATOR &&
    prototype.innovatorId.toString() !== loggedInUser.id
  ) {
    const error = new Error(
      "You do not have permission to view this prototype timeline."
    );
    error.statusCode = 403;
    throw error;
  }

  return PrototypeTimeline.find({ prototypeId })
    .populate("changedBy", "fullName email role")
    .sort({ createdAt: 1 })
    .lean();
};