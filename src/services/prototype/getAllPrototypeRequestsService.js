import PrototypeRequest from "../../models/PrototypeRequest.js";

export const getAllPrototypeRequests = async () => {
  const prototypes = await PrototypeRequest.find()
    .populate(
      "innovatorId",
      "fullName email phone organizationName district"
    )
    .sort({ createdAt: -1 })
    .lean();

  return prototypes;
};