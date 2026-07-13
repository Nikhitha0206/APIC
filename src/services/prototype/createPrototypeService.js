import PrototypeRequest from "../../models/PrototypeRequest.js";
import { generateRequestCode } from "../../utils/generateRequestCode.js";
import { PROTOTYPE_STATUS } from "../../constants/prototypeStatus.js";
import { createTimelineEntry } from "./createTimelineEntryService.js";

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
    expectedOutcome: prototypeData.expectedOutcome?.trim() || "",
    currentDevelopmentStage:
      prototypeData.currentDevelopmentStage,
    supportRequired: prototypeData.supportRequired,
    preferredDistrict: prototypeData.preferredDistrict.trim(),
    expectedTimeline:
      prototypeData.expectedTimeline?.trim() || "",
    budgetRange:
      prototypeData.budgetRange?.trim() || "",
    attachments: [],
    status: PROTOTYPE_STATUS.SUBMITTED,
    currentStage: PROTOTYPE_STATUS.SUBMITTED,
    progress: 10,
  });

  await createTimelineEntry({
    prototypeId: prototype._id,
    status: PROTOTYPE_STATUS.SUBMITTED,
    remarks: "Prototype request submitted successfully.",
    changedBy: loggedInUser.id,
    changedByRole: loggedInUser.role,
  });

  return prototype;
};