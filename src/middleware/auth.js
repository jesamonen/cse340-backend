
// Check whether the user is logged in
const requireLogin = (req, res, next) => {
  if (!req.session.user) {
    req.flash("error", "Please log in to access that page.");
    return res.redirect("/login");
  }

  next();
};

// Check whether the logged-in user has the required role
const requireRole = (requiredRole) => {
  return (req, res, next) => {
    if (!req.session.user) {
      req.flash("error", "Please log in to access that page.");
      return res.redirect("/login");
    }

    if (req.session.user.role !== requiredRole) {
      req.flash("error", "You are not authorized to access that page.");
      return res.redirect("/dashboard");
    }

    next();
  };
};

export {
  requireLogin,
  requireRole,
};
