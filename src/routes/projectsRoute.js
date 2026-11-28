
import express from "express";

import {
  buildProjects,
  buildAddProject,
  createProjectHandler,
} from "../controllers/projectsController.js";

import { requireRole } from "../middleware/auth.js";

const router = express.Router();

// Display all service projects (public)
router.get("/", buildProjects);

// Display create project form (admin only)
router.get("/new", requireRole("admin"), buildAddProject);

// Process create project form (admin only)
router.post("/new", requireRole("admin"), createProjectHandler);

export default router;
