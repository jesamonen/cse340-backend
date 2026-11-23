
import express from "express";

import {
  buildCategories,
  buildAddCategory,
  addCategory,
  buildEditCategory,
  editCategory,
} from "../controllers/categoriesController.js";

const router = express.Router();

// Display all categories
router.get("/", buildCategories);

// Add category
router.get("/new-category", buildAddCategory);
router.post("/new-category", addCategory);

// Edit category
router.get("/edit-category/:id", buildEditCategory);
router.post("/edit-category/:id", editCategory);

export default router;
