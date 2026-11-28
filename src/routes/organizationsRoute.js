
import express from "express";

import {
  buildOrganizations,
  buildAddOrganization,
  createOrganizationHandler,
} from "../controllers/organizationsController.js";

import { requireRole } from "../middleware/auth.js";

const router = express.Router();

// Display all organizations (public)
router.get("/", buildOrganizations);

// Display create organization form (admin only)
router.get("/new", requireRole("admin"), buildAddOrganization);

// Process create organization form (admin only)
router.post("/new", requireRole("admin"), createOrganizationHandler);

export default router;
