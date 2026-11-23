
import express from "express";

import {
  buildProjectDetail,
  buildEditProject,
  updateProjectHandler,
  updateProjectCategoriesHandler,
} from "../controllers/projectController.js";

const router = express.Router();

router.get("/edit/:id", buildEditProject);
router.post("/edit/:id", updateProjectHandler);

// Save project category assignments
router.post("/:id/categories", updateProjectCategoriesHandler);

router.get("/:id", buildProjectDetail);

export default router;
