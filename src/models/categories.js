
import pool from "./db.js";

// Get all categories from the database
const getAllCategories = async () => {
  const sql = `
    SELECT
      category_id,
      category_name,
      category_description
    FROM category
    ORDER BY category_name ASC;
  `;

  const result = await pool.query(sql);

  return result.rows;
};

// Get all categories belonging to one project
const getCategoriesByProjectId = async (projectId) => {
  const sql = `
    SELECT
      c.category_id,
      c.category_name,
      c.category_description
    FROM category AS c
    INNER JOIN project_category AS pc
      ON c.category_id = pc.category_id
    WHERE pc.project_id = $1
    ORDER BY c.category_name ASC;
  `;

  const result = await pool.query(sql, [projectId]);

  return result.rows;
};

// Get one category by its ID
const getCategoryById = async (categoryId) => {
  const sql = `
    SELECT
      category_id,
      category_name,
      category_description
    FROM category
    WHERE category_id = $1;
  `;

  const result = await pool.query(sql, [categoryId]);

  return result.rows[0];
};


// Create a new category
const createCategory = async (categoryName) => {
  const sql = `
    INSERT INTO category (category_name, category_description)
    VALUES ($1, '')
    RETURNING *;
  `;

  const result = await pool.query(sql, [categoryName]);

  return result.rows[0];
};

// Update an existing category
const updateCategory = async (categoryId, categoryName) => {
  const sql = `
    UPDATE category
    SET category_name = $1
    WHERE category_id = $2
    RETURNING *;
  `;

  const result = await pool.query(sql, [categoryName, categoryId]);

  return result.rows[0];
};


// Update categories assigned to a project
const updateProjectCategories = async (projectId, categoryIds) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      "DELETE FROM project_category WHERE project_id = $1",
      [projectId]
    );

    for (const categoryId of categoryIds) {
      await client.query(
        `INSERT INTO project_category (project_id, category_id)
         VALUES ($1, $2)`,
        [projectId, categoryId]
      );
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export {
  getAllCategories,
  getCategoriesByProjectId,
  getCategoryById,
  updateProjectCategories,
  createCategory,
  updateCategory
};