import { Router } from "express";
import { createAdmin } from "../controllers/adminController.js";
import { validateCreateAdmin } from "../validators/adminValidator.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { USER_ROLES } from "../constants/roles.js";

const router = Router();

router.post(
  "/create",
  protect,
  authorize(USER_ROLES.SUPER_ADMIN),
  validateCreateAdmin,
  createAdmin
);

export default router;