
import express from "express";
import { buildHome } from "../controllers/homeController.js";

const router = express.Router();

// Display the home page
router.get("/", buildHome);

export default router;
