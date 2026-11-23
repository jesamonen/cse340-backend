
import {
  getProjectById,
  updateProject,
} from "../models/projects.js";

import {
  getAllCategories,
  getCategoriesByProjectId,
  updateProjectCategories,
} from "../models/categories.js";

import { getAllOrganizations } from "../models/organizations.js";

// Build the project detail page
const buildProjectDetail = async (req, res, next) => {
  try {
    const projectId = req.params.id;

    const project = await getProjectById(projectId);

    if (!project) {
      return res.status(404).send("Project not found");
    }

    const categories = await getAllCategories();
    const assignedCategories = await getCategoriesByProjectId(projectId);

    const assignedCategoryIds = assignedCategories.map(
      (category) => category.category_id
    );

    res.render("project", {
      title: project.title,
      project,
      categories,
      assignedCategoryIds,
    });
  } catch (error) {
    next(error);
  }
};

// Display the edit project form
const buildEditProject = async (req, res, next) => {
  try {
    const projectId = req.params.id;
    const project = await getProjectById(projectId);

    if (!project) {
      return res.status(404).send("Project not found");
    }

    const organizations = await getAllOrganizations();

    res.render("project/edit", {
      title: "Edit Service Project",
      project,
      organizations,
    });
  } catch (error) {
    next(error);
  }
};

// Process the edit project form
const updateProjectHandler = async (req, res, next) => {
  try {
    const projectId = req.params.id;
    const organizationId = Number(req.body.organization_id);
    const title = req.body.title?.trim() || "";
    const description = req.body.description?.trim() || "";
    const location = req.body.location?.trim() || "";
    const date = req.body.date || "";

    if (
      !Number.isInteger(organizationId) ||
      organizationId < 1 ||
      !title ||
      title.length > 150 ||
      !description ||
      !location ||
      location.length > 150 ||
      !date ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      Number.isNaN(Date.parse(date))
    ) {
      req.flash(
        "error",
        "Please provide valid project details. Check all required fields and maximum lengths."
      );

      return res.redirect(`/project/edit/${projectId}`);
    }

    const updatedProject = await updateProject(
      projectId,
      organizationId,
      title,
      description,
      location,
      date
    );

    if (!updatedProject) {
      return res.status(404).send("Project not found");
    }

    req.flash("success", "Service project updated successfully.");

    res.redirect(`/project/${projectId}`);
  } catch (error) {
    next(error);
  }
};

// Save selected categories for a project
const updateProjectCategoriesHandler = async (req, res, next) => {
  try {
    const projectId = req.params.id;

    const project = await getProjectById(projectId);

    if (!project) {
      return res.status(404).send("Project not found");
    }

    let categoryIds = req.body.category_ids || [];

    if (!Array.isArray(categoryIds)) {
      categoryIds = [categoryIds];
    }

    categoryIds = categoryIds.map(Number);

    if (
      categoryIds.some(
        (id) => !Number.isInteger(id) || id < 1
      ) ||
      new Set(categoryIds).size !== categoryIds.length
    ) {
      req.flash("error", "Invalid category selection.");
      return res.redirect(`/project/${projectId}`);
    }

    const allCategories = await getAllCategories();

    const validCategoryIds = allCategories.map(
      (category) => category.category_id
    );

    if (
      categoryIds.some(
        (id) => !validCategoryIds.includes(id)
      )
    ) {
      req.flash("error", "Invalid category selection.");
      return res.redirect(`/project/${projectId}`);
    }

    await updateProjectCategories(projectId, categoryIds);

    req.flash("success", "Project categories updated successfully.");

    res.redirect(`/project/${projectId}`);
  } catch (error) {
    next(error);
  }
};

export {
  buildProjectDetail,
  buildEditProject,
  updateProjectHandler,
  updateProjectCategoriesHandler,
};
