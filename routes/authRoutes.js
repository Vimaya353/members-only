const { Router } = require("express");
const authController = require("../controllers/authController");

const router = Router();

router.get("/sign-up", authController.getSignUp);
router.post("/sign-up", authController.postSignUp);

router.get("/login", authController.getLogin);
router.post("/login", authController.postLogin);
router.post("/logout", authController.logout);

module.exports = router;