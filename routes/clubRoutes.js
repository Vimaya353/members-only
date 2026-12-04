const { Router } = require("express");
const clubController = require("../controllers/clubController");
const { ensureAuth } = require("../middleware/auth");

const router = Router();

router.get("/join", ensureAuth, clubController.getJoin);
router.post("/join", ensureAuth, clubController.postJoin);

module.exports = router;