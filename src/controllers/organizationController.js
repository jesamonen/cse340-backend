
import {
  getOrganizationById,
  updateOrganization,
} from "../models/organizations.js";

import { getProjectsByOrganizationId } from "../models/projects.js";

// Build the organization detail page
const buildOrganizationDetail = async (req, res, next) => {
  try {
    const organizationId = req.params.id;
    const organization = await getOrganizationById(organizationId);

    if (!organization) {
      return res.status(404).send("Organization not found");
    }

    const projects = await getProjectsByOrganizationId(organizationId);

    res.render("organization", {
      title: organization.name,
      organization,
      projects,
    });
  } catch (error) {
    next(error);
  }
};

// Display the edit organization form
const buildEditOrganization = async (req, res, next) => {
  try {
    const organizationId = req.params.id;
    const organization = await getOrganizationById(organizationId);

    if (!organization) {
      return res.status(404).send("Organization not found");
    }

    res.render("organization/edit", {
      title: "Edit Organization",
      organization,
    });
  } catch (error) {
    next(error);
  }
};

// Process the edit organization form
const updateOrganizationHandler = async (req, res, next) => {
  try {
    const organizationId = req.params.id;

    const name = req.body.name?.trim() || "";
    const description = req.body.description?.trim() || "";
    const contact_email = req.body.contact_email?.trim() || "";
    const logo_filename = req.body.logo_filename?.trim() || "";

    // Server-side validation
    if (
      !name ||
      name.length > 150 ||
      !description ||
      !contact_email ||
      contact_email.length > 255 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact_email) ||
      !logo_filename ||
      logo_filename.length > 255
    ) {
      req.flash(
        "error",
        "Please provide valid organization details. Check all required fields and their maximum lengths."
      );

      return res.redirect(`/organization/edit/${organizationId}`);
    }

    const updatedOrganization = await updateOrganization(
      organizationId,
      name,
      description,
      contact_email,
      logo_filename
    );

    if (!updatedOrganization) {
      return res.status(404).send("Organization not found");
    }

    req.flash("success", "Organization updated successfully.");

    res.redirect(`/organization/${organizationId}`);
  } catch (error) {
    next(error);
  }
};

export {
  buildOrganizationDetail,
  buildEditOrganization,
  updateOrganizationHandler,
};
