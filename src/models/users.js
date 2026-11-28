
import pool from "./db.js";

// Get all registered users and their roles
const getAllUsers = async () => {
  const sql = `
    SELECT
      users.user_id,
      users.name,
      users.email,
      roles.role_name
    FROM users
    JOIN roles
      ON users.role_id = roles.role_id
    ORDER BY users.name ASC;
  `;

  const result = await pool.query(sql);

  return result.rows;
};

// Find one user by email address
const getUserByEmail = async (email) => {
  const sql = `
    SELECT
      users.user_id,
      users.name,
      users.email,
      users.password_hash,
      roles.role_name
    FROM users
    JOIN roles
      ON users.role_id = roles.role_id
    WHERE users.email = $1;
  `;

  const result = await pool.query(sql, [email]);

  return result.rows[0];
};

// Register a new user with the standard user role
const createUser = async (name, email, passwordHash) => {
  const sql = `
    INSERT INTO users (
      name,
      email,
      password_hash,
      role_id
    )
    SELECT
      $1,
      $2,
      $3,
      role_id
    FROM roles
    WHERE role_name = 'user'
    RETURNING user_id, name, email;
  `;

  const result = await pool.query(sql, [
    name,
    email,
    passwordHash,
  ]);

  return result.rows[0];
};

export {
  getAllUsers,
  getUserByEmail,
  createUser,
};
