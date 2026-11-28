
import express from "express";

import {
  buildCategories,
  buildAddCategory,
  addCategory,
  buildEditCategory,
  editCategory,
} from "../controllers/categoriesController.js";

import { requireRole } from "../middleware/auth.js";

const router = express.Router();

// Display all categories (public)
router.get("/", buildCategories);

// Add category (admin only)
router.get("/new-category", requireRole("admin"), buildAddCategory);
router.post("/new-category", requireRole("admin"), addCategory);

// Edit category (admin only)
router.get("/edit-category/:id", requireRole("admin"), buildEditCategory);
router.post("/edit-category/:id", requireRole("admin"), editCategory);

export default router;
