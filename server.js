
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import session from "express-session";
import flash from "connect-flash";

import homeRoute from "./src/routes/homeRoute.js";
import organizationsRoute from "./src/routes/organizationsRoute.js";
import projectsRoute from "./src/routes/projectsRoute.js";
import categoriesRoute from "./src/routes/categoriesRoute.js";
import organizationRoute from "./src/routes/organizationRoute.js";
import projectRoute from "./src/routes/projectRoute.js";
import categoryRoute from "./src/routes/categoryRoute.js";

import { testConnection } from "./src/models/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Serve CSS, images, and other static files
app.use(express.static(path.join(__dirname, "public")));

// Configure sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || "cse340-session-secret",
    resave: false,
    saveUninitialized: false,
  })
);

// Configure flash messages
app.use(flash());

// Make flash messages available to EJS views
app.use((req, res, next) => {
  res.locals.messages = req.flash();
  next();
});

// MVC routes
app.use("/", homeRoute);
app.use("/organizations", organizationsRoute);
app.use("/organization", organizationRoute);
app.use("/projects", projectsRoute);
app.use("/project", projectRoute);
app.use("/categories", categoriesRoute);
app.use("/category", categoryRoute);

// 404 error handler
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// Start server
testConnection()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  });
