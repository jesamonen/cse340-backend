
import bcrypt from "bcrypt";

import {
  createUser,
  getUserByEmail,
} from "../models/users.js";

import { getProjectsByUserId } from "../models/volunteers.js";

// Display registration page
const buildRegister = (req, res) => {
  res.render("auth/register", {
    title: "Register",
  });
};

// Register a new user
const registerUser = async (req, res) => {
  const name = req.body.name?.trim();
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;

  if (!name || !email || !password) {
    req.flash("error", "Please complete all required fields.");
    return res.redirect("/register");
  }

  if (password.length < 8) {
    req.flash("error", "Password must be at least 8 characters.");
    return res.redirect("/register");
  }

  try {
    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      req.flash("error", "An account with that email already exists.");
      return res.redirect("/register");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await createUser(name, email, passwordHash);

    req.flash("success", "Registration successful. Please log in.");
    return res.redirect("/login");
  } catch (error) {
    console.error("Registration error:", error.message);

    req.flash("error", "Unable to complete registration. Please try again.");
    return res.redirect("/register");
  }
};

// Display login page
const buildLogin = (req, res) => {
  res.render("auth/login", {
    title: "Login",
  });
};

// Log in an existing user
const loginUser = async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;

  if (!email || !password) {
    req.flash("error", "Please enter your email and password.");
    return res.redirect("/login");
  }

  try {
    const user = await getUserByEmail(email);

    if (!user) {
      req.flash("error", "Invalid email or password.");
      return res.redirect("/login");
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      req.flash("error", "Invalid email or password.");
      return res.redirect("/login");
    }

    req.session.user = {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role_name,
    };

    req.flash("success", `Welcome, ${user.name}!`);
    return res.redirect("/dashboard");
  } catch (error) {
    console.error("Login error:", error.message);

    req.flash("error", "Unable to log in. Please try again.");
    return res.redirect("/login");
  }
};

// Log out the current user
const logoutUser = (req, res) => {
  delete req.session.user;

  req.flash("success", "You have been logged out.");
  return res.redirect("/login");
};

// Display protected dashboard and volunteer projects
const buildDashboard = async (req, res, next) => {
  try {
    const userId = req.session.user.user_id;

    const projects = await getProjectsByUserId(userId);

    res.render("auth/dashboard", {
      title: "Dashboard",
      projects,
    });
  } catch (error) {
    next(error);
  }
};

export {
  buildRegister,
  registerUser,
  buildLogin,
  loginUser,
  logoutUser,
  buildDashboard,
};
