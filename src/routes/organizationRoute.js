
import express from "express";

import {
  buildOrganizationDetail,
  buildEditOrganization,
  updateOrganizationHandler,
} from "../controllers/organizationController.js";

const router = express.Router();

// Display edit organization form
router.get("/edit/:id", buildEditOrganization);

// Process edit organization form
router.post("/edit/:id", updateOrganizationHandler);

// Display one organization and its projects
router.get("/:id", buildOrganizationDetail);

export default router;
