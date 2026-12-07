
import express from "express";

import {
  buildProjectDetail,
  buildEditProject,
  updateProjectHandler,
  updateProjectCategoriesHandler,
  volunteerForProject,
  removeVolunteerFromProject,
} from "../controllers/projectController.js";

import { requireLogin } from "../middleware/auth.js";

const router = express.Router();

// Project editing routes
router.get("/edit/:id", buildEditProject);
router.post("/edit/:id", updateProjectHandler);

// Project category route
router.post("/:id/categories", updateProjectCategoriesHandler);

// Volunteering routes - login required
router.post("/:id/volunteer", requireLogin, volunteerForProject);
router.post("/:id/remove-volunteer", requireLogin, removeVolunteerFromProject);

// Project details route
router.get("/:id", buildProjectDetail);

export default router;
