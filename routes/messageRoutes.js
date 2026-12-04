const { Router } = require("express");
const messageController = require("../controllers/messageController");
const { ensureAuth } = require("../middleware/auth");

const router = Router();

router.get("/", messageController.getHome);
router.get("/messages/new", ensureAuth, messageController.getNewMessage);
router.post("/messages/new", ensureAuth, messageController.postNewMessage);

module.exports = router;