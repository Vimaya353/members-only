const { Router } = require("express");
const authController = require("../controllers/authController");

const router = Router();

router.get("/sign-up", authController.getSignUp);
router.post("/sign-up", authController.postSignUp);

module.exports = router;