
import express from "express";

import {
  buildProjects,
  buildAddProject,
  createProjectHandler,
} from "../controllers/projectsController.js";

const router = express.Router();

// Display all service projects
router.get("/", buildProjects);

// Display create project form
router.get("/new", buildAddProject);

// Process create project form
router.post("/new", createProjectHandler);

export default router;
