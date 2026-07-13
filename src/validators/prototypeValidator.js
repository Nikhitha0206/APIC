import { errorResponse } from "../utils/errorResponse.js";
import { PROTOTYPE_CATEGORIES } from "../constants/prototypeCategories.js";
import { DEVELOPMENT_STAGES } from "../constants/developmentStages.js";

export const validateCreatePrototype = (req, res, next) => {
  const {
    projectTitle,
    category,
    problemStatement,
    proposedSolution,
    currentDevelopmentStage,
    supportRequired,
    preferredDistrict,
    expectedOutcome,
  } = req.body;

  const errors = [];

  if (!projectTitle || projectTitle.trim().length < 3) {
    errors.push("Project title must contain at least 3 characters.");
  }

  if (!category) {
    errors.push("Prototype category is required.");
  } else if (!Object.values(PROTOTYPE_CATEGORIES).includes(category)) {
    errors.push("Invalid prototype category.");
  }

  if (!problemStatement || problemStatement.trim().length < 20) {
    errors.push(
      "Problem statement must contain at least 20 characters."
    );
  }

  if (!proposedSolution || proposedSolution.trim().length < 20) {
    errors.push(
      "Proposed solution must contain at least 20 characters."
    );
  }

  if (!currentDevelopmentStage) {
    errors.push("Current development stage is required.");
  } else if (
    !Object.values(DEVELOPMENT_STAGES).includes(
      currentDevelopmentStage
    )
  ) {
    errors.push("Invalid development stage.");
  }

  if (
    !Array.isArray(supportRequired) ||
    supportRequired.length === 0
  ) {
    errors.push("Select at least one support type.");
  } else {
    const invalidSupport = supportRequired.some(
      (item) => typeof item !== "string" || item.trim() === ""
    );

    if (invalidSupport) {
      errors.push("Support requirements must be valid text values.");
    }
  }

  if (!preferredDistrict || preferredDistrict.trim() === "") {
    errors.push("Preferred district is required.");
  }

  if (
    expectedOutcome &&
    expectedOutcome.trim().length > 1500
  ) {
    errors.push(
      "Expected outcome cannot exceed 1500 characters."
    );
  }

  if (errors.length > 0) {
    return errorResponse(
      res,
      "Validation failed",
      errors,
      400
    );
  }

  next();
};