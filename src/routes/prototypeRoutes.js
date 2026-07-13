import { Router } from "express";

import {
  validateCreatePrototype
}
from "../validators/prototypeValidator.js";

import {
  protect
}
from "../middleware/authMiddleware.js";

import {
  authorize
}
from "../middleware/roleMiddleware.js";

import {
  USER_ROLES
}
from "../constants/roles.js";
const router = Router();
 import {
  createPrototype,
  getMyPrototypes,
  getAllPrototypes,
  changePrototypeStatus,
  getTimeline,
  assignFacility,
} from "../controllers/prototypeController.js";
import { validatePrototypeStatusUpdate } from "../validators/prototypeStatusValidator.js";
import { validateAssignFacility } from "../validators/assignFacilityValidator.js";
router.post(
  "/",
  protect,
  authorize(USER_ROLES.INNOVATOR),
  validateCreatePrototype,
  createPrototype
);
router.get(
  "/my",
  protect,
  authorize(USER_ROLES.INNOVATOR),
  getMyPrototypes
);
router.get(
  "/admin",
  protect,
  authorize(USER_ROLES.APIC_ADMIN),
  getAllPrototypes
);
router.patch(
  "/:id/status",
  protect,
  authorize(
    USER_ROLES.APIC_ADMIN,
    USER_ROLES.SUPER_ADMIN
  ),
  validatePrototypeStatusUpdate,
  changePrototypeStatus
);
router.get(
  "/:id/timeline",
  protect,
  authorize(
    USER_ROLES.INNOVATOR,
    USER_ROLES.APIC_ADMIN,
    USER_ROLES.SUPER_ADMIN
  ),
  getTimeline
);
router.patch(
  "/:id/assign-facility",
  protect,
  authorize(
    USER_ROLES.APIC_ADMIN,
    USER_ROLES.SUPER_ADMIN
  ),
  validateAssignFacility,
  assignFacility
);
export default router;