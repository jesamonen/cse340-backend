
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
} from "../models/categories.js";

// Build the categories page
const buildCategories = async (req, res, next) => {
  try {
    const categories = await getAllCategories();

    res.render("categories", {
      title: "Service Project Categories",
      categories,
    });
  } catch (error) {
    next(error);
  }
};

// Display the add category form
const buildAddCategory = (req, res) => {
  res.render("category/add", {
    title: "Add Category",
  });
};

// Process the new category form
const addCategory = async (req, res, next) => {
  try {
    const categoryName = req.body.category_name?.trim() || "";

    if (!categoryName || categoryName.length < 3 || categoryName.length > 100) {
      req.flash(
        "error",
        "Category name must be between 3 and 100 characters."
      );
      return res.redirect("/categories/new-category");
    }

    await createCategory(categoryName);

    req.flash("success", "Category created successfully.");
    res.redirect("/categories");
  } catch (error) {
    if (error.code === "23505") {
      req.flash("error", "A category with that name already exists.");
      return res.redirect("/categories/new-category");
    }

    next(error);
  }
};

// Display the edit category form
const buildEditCategory = async (req, res, next) => {
  try {
    const category = await getCategoryById(req.params.id);

    if (!category) {
      return res.status(404).send("Category not found");
    }

    res.render("category/edit", {
      title: "Edit Category",
      category,
    });
  } catch (error) {
    next(error);
  }
};

// Process the edit category form
const editCategory = async (req, res, next) => {
  try {
    const categoryId = req.params.id;
    const categoryName = req.body.category_name?.trim() || "";

    if (!categoryName || categoryName.length < 3 || categoryName.length > 100) {
      req.flash(
        "error",
        "Category name must be between 3 and 100 characters."
      );
      return res.redirect(`/categories/edit-category/${categoryId}`);
    }

    const updatedCategory = await updateCategory(categoryId, categoryName);

    if (!updatedCategory) {
      return res.status(404).send("Category not found");
    }

    req.flash("success", "Category updated successfully.");
    res.redirect("/categories");
  } catch (error) {
    if (error.code === "23505") {
      req.flash("error", "A category with that name already exists.");
      return res.redirect(`/categories/edit-category/${req.params.id}`);
    }

    next(error);
  }
};

export {
  buildCategories,
  buildAddCategory,
  addCategory,
  buildEditCategory,
  editCategory,
};
