import { createPrototypeRequest } from "../services/prototype/createPrototypeService.js";
import { getMyPrototypeRequests } from "../services/prototype/getMyPrototypesService.js";
import { getAllPrototypeRequests } from "../services/prototype/getAllPrototypeRequestsService.js";
import { updatePrototypeStatus } from "../services/prototype/updatePrototypeStatusService.js";
import { getPrototypeTimeline } from "../services/prototype/getPrototypeTimelineService.js";
import { successResponse } from "../utils/successResponse.js";
import { errorResponse } from "../utils/errorResponse.js";
import { assignFacilityToPrototype } from "../services/prototype/assignFacilityService.js";
export const createPrototype = async (req, res) => {
  try {
    const prototype = await createPrototypeRequest(
      req.body,
      req.user
    );

    return successResponse(
      res,
      "Prototype request submitted successfully.",
      prototype,
      201
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to submit prototype request.",
      [],
      error.statusCode || 500
    );
  }
};

export const getMyPrototypes = async (req, res) => {
  try {
    const prototypes = await getMyPrototypeRequests(req.user);

    return successResponse(
      res,
      "Prototype requests retrieved successfully.",
      prototypes,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to retrieve prototype requests.",
      [],
      error.statusCode || 500
    );
  }
};

export const getAllPrototypes = async (req, res) => {
  try {
    const prototypes = await getAllPrototypeRequests();

    return successResponse(
      res,
      "Prototype requests retrieved successfully.",
      prototypes,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to retrieve prototype requests.",
      [],
      error.statusCode || 500
    );
  }
};

export const changePrototypeStatus = async (req, res) => {
  try {
    const prototype = await updatePrototypeStatus(
      req.params.id,
      req.body,
      req.user
    );

    return successResponse(
      res,
      "Prototype status updated successfully.",
      prototype,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to update prototype status.",
      [],
      error.statusCode || 500
    );
  }
};
export const getTimeline = async (req, res) => {
  try {
    const timeline = await getPrototypeTimeline(
      req.params.id,
      req.user
    );

    return successResponse(
      res,
      "Prototype timeline retrieved successfully.",
      timeline,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to retrieve prototype timeline.",
      [],
      error.statusCode || 500
    );
  }
};
export const assignFacility = async (req, res) => {
  try {
    const prototype = await assignFacilityToPrototype(
      req.params.id,
      req.body.facilityId,
      req.user
    );

    return successResponse(
      res,
      "Facility assigned successfully.",
      prototype,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to assign facility.",
      [],
      error.statusCode || 500
    );
  }
};