import { Router } from "express";

import { createFacilityController,getFacilitiesController,getFacilityByIdController,updateFacilityController, deactivateFacilityController,
} from "../controllers/facilityController.js";

import { validateFacility } from "../validators/facilityValidator.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

import { USER_ROLES } from "../constants/roles.js";

const router = Router();

router.post(
  "/",
  protect,
  authorize(USER_ROLES.SUPER_ADMIN),
  validateFacility,
  createFacilityController
);
router.get(
  "/",
  protect,
  getFacilitiesController
);
router.get(
  "/:id",
  protect,
  getFacilityByIdController
);
router.put(
  "/:id",
  protect,
  authorize(USER_ROLES.SUPER_ADMIN),
  validateFacility,
  updateFacilityController
);
router.patch(
  "/:id/deactivate",
  protect,
  authorize(USER_ROLES.SUPER_ADMIN),
  deactivateFacilityController
);
export default router;