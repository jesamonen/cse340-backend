
import { getAllUsers } from "../models/users.js";

// Display all registered users
const buildUsers = async (req, res) => {
  try {
    const users = await getAllUsers();

    res.render("users", {
      title: "Registered Users",
      users,
    });
  } catch (error) {
    console.error("Error retrieving users:", error.message);

    req.flash("error", "Unable to retrieve registered users.");
    return res.redirect("/dashboard");
  }
};

export { buildUsers };
