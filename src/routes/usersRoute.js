
import express from "express";

import { buildUsers } from "../controllers/usersController.js";
import { requireRole } from "../middleware/auth.js";

const router = express.Router();

// Display registered users (admin only)
router.get("/", requireRole("admin"), buildUsers);

export default router;
