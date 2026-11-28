
import express from "express";

import {
  buildRegister,
  registerUser,
  buildLogin,
  loginUser,
  logoutUser,
  buildDashboard,
} from "../controllers/authController.js";

import { requireLogin } from "../middleware/auth.js";

const router = express.Router();

// Registration
router.get("/register", buildRegister);
router.post("/register", registerUser);

// Login
router.get("/login", buildLogin);
router.post("/login", loginUser);

// Logout
router.post("/logout", requireLogin, logoutUser);

// Protected dashboard
router.get("/dashboard", requireLogin, buildDashboard);

export default router;
