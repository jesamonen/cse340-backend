
import {
  getAllProjects,
  createProject,
} from "../models/projects.js";

import { getAllOrganizations } from "../models/organizations.js";

// Build the service projects page
const buildProjects = async (req, res, next) => {
  try {
    const projects = await getAllProjects();

    res.render("projects", {
      title: "Service Projects",
      projects,
    });
  } catch (error) {
    next(error);
  }
};

// Display the create project form
const buildAddProject = async (req, res, next) => {
  try {
    const organizations = await getAllOrganizations();

    res.render("project/add", {
      title: "Add Service Project",
      organizations,
    });
  } catch (error) {
    next(error);
  }
};

// Process the create project form
const createProjectHandler = async (req, res, next) => {
  try {
    const organizationId = Number(req.body.organization_id);
    const title = req.body.title?.trim() || "";
    const description = req.body.description?.trim() || "";
    const location = req.body.location?.trim() || "";
    const date = req.body.date || "";

    // Server-side validation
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

      return res.redirect("/projects/new");
    }

    await createProject(
      organizationId,
      title,
      description,
      location,
      date
    );

    req.flash("success", "Service project created successfully.");

    res.redirect("/projects");
  } catch (error) {
    next(error);
  }
};

export {
  buildProjects,
  buildAddProject,
  createProjectHandler,
};
