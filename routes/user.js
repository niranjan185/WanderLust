const express = require("express");
const router = express.Router();
const user = require("../models/user.js");
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userscontroller = require("../controllers/users.js");

//register
router
  .route("/signup")
  .get(userscontroller.renderuserForm)
  .post(wrapAsync(userscontroller.signup));

///login
router
  .route("/login")
  .get(userscontroller.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userscontroller.login,
  );

router.get("/logout", userscontroller.logout);

module.exports = router;
