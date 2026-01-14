const { getUser } = require("../service/auth");

function restrictToLoggedInUser(req, res, next) {
  const token = req.cookies.jwt;

  if (!token) {
    return res.render("login");
  }

  try {
    const user = getUser(token);
    req.user = user;
    next();
  } catch (err) {
    console.log("JWT Error:", err.message);
    return res.render("login");
  }
}

async function checkAuth(req, res, next) {
  const token = req.cookies.jwt;

  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const user = getUser(token);
    req.user = user;
  } catch (err) {
    console.log("JWT Error:", err.message);
    req.user = null;
  }

  next();
}

module.exports = {
  restrictToLoggedInUser,
  checkAuth
};
