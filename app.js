require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const passport = require("./config/passport");
const pool = require("./db/pool");
const authRoutes = require("./routes/authRoutes");
const clubRoutes = require("./routes/clubRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();
app.set("trust proxy", 1);
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    store: new pgSession({ pool, createTableIfMissing: true }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7,
      httpOnly: true, // JavaScript in the browser can't read the cookie
      sameSite: "lax", // helps block cross-site request forgery
      secure: process.env.NODE_ENV === "production", // HTTPS only in production
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Make the logged-in user available in every EJS template
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});


app.use("/", authRoutes);
app.use("/", clubRoutes);
app.use("/", messageRoutes);


// Error-handling middleware (must have 4 arguments and come last)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));