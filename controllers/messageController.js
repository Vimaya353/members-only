const { body, validationResult } = require("express-validator");
const db = require("../db/queries");

const validateMessage = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ max: 255 }).withMessage("Title is too long (max 255)"),
  body("text")
    .trim()
    .notEmpty().withMessage("Message text is required")
    .isLength({ max: 2000 }).withMessage("Message is too long (max 2000)"),
];

async function getHome(req, res, next) {
  try {
    const rows = await db.getAllMessages();
    const isMember = req.user && req.user.is_member;

    const messages = rows.map((m) => {
      if (isMember) {
        return {
          id: m.id,
          title: m.title,
          text: m.text,
          author: `${m.first_name} ${m.last_name}`,
          createdAt: m.created_at,
        };
      }
      // Non-members: author and date are never sent to the template
      return { id: m.id, title: m.title, text: m.text };
    });

    res.render("index", { messages, isMember });
  } catch (err) {
    next(err);
  }
}

function getNewMessage(req, res) {
  res.render("new-message", { errors: [], values: {} });
}

async function postNewMessage(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render("new-message", {
      errors: errors.array(),
      values: req.body,
    });
  }

  try {
    await db.createMessage({
      title: req.body.title,
      text: req.body.text,
      userId: req.user.id, // from the session, never from the form
    });
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

async function deleteMessage(req, res, next) {
  try {
    await db.deleteMessage(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getHome,
  getNewMessage,
  postNewMessage: [validateMessage, postNewMessage],
  deleteMessage
};