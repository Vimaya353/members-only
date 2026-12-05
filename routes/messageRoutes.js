const { Router } = require("express");
const messageController = require("../controllers/messageController");
const { ensureAuth, ensureAdmin } = require("../middleware/auth");

const router = Router();

router.get("/", messageController.getHome);
router.get("/messages/new", ensureAuth, messageController.getNewMessage);
router.post("/messages/new", ensureAuth, messageController.postNewMessage);
router.post("/messages/:id/delete", ensureAdmin, messageController.deleteMessage);

module.exports = router;