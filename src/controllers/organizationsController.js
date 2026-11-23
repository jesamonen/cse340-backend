
import {
  getAllOrganizations,
  createOrganization,
} from "../models/organizations.js";

// Build the organizations page
const buildOrganizations = async (req, res, next) => {
  try {
    const organizations = await getAllOrganizations();

    res.render("organizations", {
      title: "Organizations",
      organizations,
    });
  } catch (error) {
    next(error);
  }
};

// Display the create organization form
const buildAddOrganization = (req, res) => {
  res.render("organization/add", {
    title: "Add Organization",
  });
};

// Process the create organization form
const createOrganizationHandler = async (req, res, next) => {
  try {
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

      return res.redirect("/organizations/new");
    }

    await createOrganization(
      name,
      description,
      contact_email,
      logo_filename
    );

    req.flash("success", "Organization created successfully.");

    res.redirect("/organizations");
  } catch (error) {
    next(error);
  }
};

export {
  buildOrganizations,
  buildAddOrganization,
  createOrganizationHandler,
};
