const bcrypt = require("bcryptjs");
const { body, validationResult } = require("express-validator");
const db = require("../db/queries");

const validateSignUp = [
  body("firstName")
    .trim()
    .notEmpty().withMessage("First name is required")
    .isLength({ max: 100 }).withMessage("First name is too long"),

  body("lastName")
    .trim()
    .notEmpty().withMessage("Last name is required")
    .isLength({ max: 100 }).withMessage("Last name is too long"),

  body("email")
    .trim()
    .isEmail().withMessage("Enter a valid email")
    .normalizeEmail()
    .custom(async (email) => {
      const existing = await db.getUserByEmail(email);
      if (existing) throw new Error("That email is already registered");
    }),

  body("password")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),

  body("confirmPassword")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
];

function getSignUp(req, res) {
  res.render("sign-up", { errors: [], values: {} });
}

async function postSignUp(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("sign-up", {
      errors: errors.array(),
      values: req.body, // refill the form so users don't retype everything
    });
  }

  try {
    const { firstName, lastName, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await db.createUser({ firstName, lastName, email, password: hashed });
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

const passport = require("passport");

function getLogin(req, res) {
  const messages = req.session.messages || [];
  req.session.messages = []; // show each error once
  res.render("login", { errors: messages });
}

const postLogin = [
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureMessage: true,
    keepSessionInfo: true, // Passport regenerates the session on login; this keeps returnTo
  }),
  (req, res) => {
    const dest = req.session.returnTo || "/";
    delete req.session.returnTo;
    res.redirect(dest);
  },
];

function logout(req, res, next) {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("/");
  });
}

module.exports = {
  getSignUp,
  postSignUp: [validateSignUp, postSignUp],
  getLogin,
  postLogin,
  logout,
};