import { createFacility } from "../services/facility/createFacilityService.js";
import { successResponse } from "../utils/successResponse.js";
import { errorResponse } from "../utils/errorResponse.js";
import { getFacilities } from "../services/facility/getFacilitiesService.js";
import { getFacilityById } from "../services/facility/getFacilityByIdService.js";
import { updateFacility } from "../services/facility/updateFacilityService.js";
//import { updateFacility } from "../services/facility/updateFacilityService.js";
import { deactivateFacility } from "../services/facility/deactivateFacilityService.js";
export const createFacilityController = async (
  req,
  res
) => {
  try {
    const facility = await createFacility(req.body);

    return successResponse(
      res,
      "Facility created successfully.",
      facility,
      201
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message,
      [],
      error.statusCode || 500
    );
  }
};
export const getFacilitiesController = async (
  req,
  res
) => {
  try {

    const facilities =
      await getFacilities();

    return successResponse(
      res,
      "Facilities retrieved successfully.",
      facilities,
      200
    );

  } catch (error) {

    return errorResponse(
      res,
      error.message,
      [],
      error.statusCode || 500
    );

  }
};
export const getFacilityByIdController = async (req, res) => {
  try {
    const facility = await getFacilityById(req.params.id);

    return successResponse(
      res,
      "Facility retrieved successfully.",
      facility,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to retrieve facility.",
      [],
      error.statusCode || 500
    );
  }
};
export const updateFacilityController = async (req, res) => {
  try {
    const facility = await updateFacility(
      req.params.id,
      req.body
    );

    return successResponse(
      res,
      "Facility updated successfully.",
      facility,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to update facility.",
      [],
      error.statusCode || 500
    );
  }
};
export const deactivateFacilityController = async (req, res) => {
  try {
    const facility = await deactivateFacility(req.params.id);

    return successResponse(
      res,
      "Facility deactivated successfully.",
      facility,
      200
    );
  } catch (error) {
    return errorResponse(
      res,
      error.message || "Unable to deactivate facility.",
      [],
      error.statusCode || 500
    );
  }
};