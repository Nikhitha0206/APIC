import PrototypeRequest from "../../models/PrototypeRequest.js";
import { generateRequestCode } from "../../utils/generateRequestCode.js";
import { PROTOTYPE_STATUS } from "../../constants/prototypeStatus.js";

export const createPrototypeRequest = async (
  prototypeData,
  loggedInUser
) => {

  const requestCode = await generateRequestCode();

  const prototype = await PrototypeRequest.create({

    requestCode,

    innovatorId: loggedInUser.id,

    projectTitle: prototypeData.projectTitle.trim(),

    category: prototypeData.category,

    problemStatement: prototypeData.problemStatement.trim(),

    proposedSolution: prototypeData.proposedSolution.trim(),

    expectedOutcome:
      prototypeData.expectedOutcome?.trim() || "",

    currentDevelopmentStage:
      prototypeData.currentDevelopmentStage,

    supportRequired:
      prototypeData.supportRequired,

    preferredDistrict:
      prototypeData.preferredDistrict.trim(),

    expectedTimeline:
      prototypeData.expectedTimeline || "",

    budgetRange:
      prototypeData.budgetRange || "",

    attachments: [],

    status: PROTOTYPE_STATUS.SUBMITTED,

    currentStage: PROTOTYPE_STATUS.SUBMITTED,

    progress: 10
  });

  return prototype;
};
export const getMyPrototypeRequests = async (loggedInUser) => {
  const prototypes = await PrototypeRequest.find({
    innovatorId: loggedInUser.id,
  })
    .sort({ createdAt: -1 })
    .lean();

  return prototypes;
};