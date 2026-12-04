const db = require("../db/queries");

function getJoin(req, res) {
  res.render("join", { error: null });
}

async function postJoin(req, res, next) {
  try {
    const passcode = (req.body.passcode || "").trim();

    if (passcode === process.env.ADMIN_PASSCODE) {
      await db.makeAdmin(req.user.id);
      return res.redirect("/");
    }

    if (passcode === process.env.CLUB_PASSCODE) {
      await db.makeMember(req.user.id);
      return res.redirect("/");
    }

    res.status(400).render("join", { error: "Wrong passcode. Try again." });
  } catch (err) {
    next(err);
  }
}

module.exports = { getJoin, postJoin };