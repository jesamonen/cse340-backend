
import express from "express";

import {
  buildOrganizationDetail,
  buildEditOrganization,
  updateOrganizationHandler,
} from "../controllers/organizationController.js";

import { requireRole } from "../middleware/auth.js";

const router = express.Router();

// Display edit organization form (admin only)
router.get("/edit/:id", requireRole("admin"), buildEditOrganization);

// Process edit organization form (admin only)
router.post("/edit/:id", requireRole("admin"), updateOrganizationHandler);

// Display one organization and its projects (public)
router.get("/:id", buildOrganizationDetail);

export default router;
