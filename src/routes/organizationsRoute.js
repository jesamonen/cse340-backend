
import express from "express";

import {
  buildOrganizations,
  buildAddOrganization,
  createOrganizationHandler,
} from "../controllers/organizationsController.js";

const router = express.Router();

// Display all organizations
router.get("/", buildOrganizations);

// Display create organization form
router.get("/new", buildAddOrganization);

// Process create organization form
router.post("/new", createOrganizationHandler);

export default router;
