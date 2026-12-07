
import pool from "./db.js";

// Add a user as a volunteer for a project
const addVolunteer = async (userId, projectId) => {
  const sql = `
    INSERT INTO project_volunteer (user_id, project_id)
    VALUES ($1, $2)
    ON CONFLICT (user_id, project_id) DO NOTHING
    RETURNING user_id, project_id;
  `;

  const result = await pool.query(sql, [userId, projectId]);

  return result.rows[0];
};

// Remove a user from a project
const removeVolunteer = async (userId, projectId) => {
  const sql = `
    DELETE FROM project_volunteer
    WHERE user_id = $1
      AND project_id = $2
    RETURNING user_id, project_id;
  `;

  const result = await pool.query(sql, [userId, projectId]);

  return result.rows[0];
};

// Get all projects a user has volunteered for
const getProjectsByUserId = async (userId) => {
  const sql = `
    SELECT
      sp.project_id,
      sp.title,
      sp.description,
      sp.location,
      TO_CHAR(sp.date, 'FMMonth DD, YYYY') AS formatted_date,
      o.name AS organization_name
    FROM project_volunteer AS pv
    INNER JOIN service_project AS sp
      ON pv.project_id = sp.project_id
    INNER JOIN organization AS o
      ON sp.organization_id = o.organization_id
    WHERE pv.user_id = $1
    ORDER BY sp.date ASC;
  `;

  const result = await pool.query(sql, [userId]);

  return result.rows;
};

// Check whether a user has volunteered for a project
const isVolunteer = async (userId, projectId) => {
  const sql = `
    SELECT 1
    FROM project_volunteer
    WHERE user_id = $1
      AND project_id = $2;
  `;

  const result = await pool.query(sql, [userId, projectId]);

  return result.rowCount > 0;
};

// Export model functions
export {
  addVolunteer,
  removeVolunteer,
  getProjectsByUserId,
  isVolunteer,
};
