import { Router } from "express";

import {
  signup,
  login,
  getCurrentUser,
} from "../controllers/authController.js";
import {
  validateSignup,
  validateLogin,
} from "../validators/authValidator.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { USER_ROLES } from "../constants/roles.js";

const router = Router();

router.post("/signup", validateSignup, signup);
router.post("/login", validateLogin, login);
router.get("/me", protect, getCurrentUser);

router.get(
  "/admin-test",
  protect,
  authorize(USER_ROLES.APIC_ADMIN),
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Welcome APIC Admin",
    });
  }
);

export default router;