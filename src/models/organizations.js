
import pool from "./db.js";

// Get all organizations from the database
const getAllOrganizations = async () => {
  const sql = `
    SELECT
      organization_id,
      name,
      description,
      contact_email,
      logo_filename
    FROM organization
    ORDER BY name ASC;
  `;

  const result = await pool.query(sql);

  return result.rows;
};

// Get one organization by its ID
const getOrganizationById = async (organizationId) => {
  const sql = `
    SELECT
      organization_id,
      name,
      description,
      contact_email,
      logo_filename
    FROM organization
    WHERE organization_id = $1;
  `;

  const result = await pool.query(sql, [organizationId]);

  return result.rows[0];
};

// Create a new organization
const createOrganization = async (
  name,
  description,
  contactEmail,
  logoFilename
) => {
  const sql = `
    INSERT INTO organization
      (name, description, contact_email, logo_filename)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const result = await pool.query(sql, [
    name,
    description,
    contactEmail,
    logoFilename,
  ]);

  return result.rows[0];
};

// Update an existing organization
const updateOrganization = async (
  organizationId,
  name,
  description,
  contactEmail,
  logoFilename
) => {
  const sql = `
    UPDATE organization
    SET
      name = $1,
      description = $2,
      contact_email = $3,
      logo_filename = $4
    WHERE organization_id = $5
    RETURNING *;
  `;

  const result = await pool.query(sql, [
    name,
    description,
    contactEmail,
    logoFilename,
    organizationId,
  ]);

  return result.rows[0];
};

export {
  getAllOrganizations,
  getOrganizationById,
  createOrganization,
  updateOrganization,
};
