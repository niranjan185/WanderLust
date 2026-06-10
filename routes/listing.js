const express = require("express");
const router = express.Router();
const listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validatelisting } = require("../middleware.js");
const listingcontroller = require("../controllers/listings.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

//index route
//create route

router
  .route("/")
  .get(wrapAsync(listingcontroller.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validatelisting,
    wrapAsync(listingcontroller.createListing),
  );
//new
router.get("/new", isLoggedIn, listingcontroller.renderNewForm);

//search
router.get(
    "/search",
    wrapAsync(listingcontroller.searchListings)
);

// show route
//update
router
  .route("/:id")
  .get(wrapAsync(listingcontroller.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validatelisting,
    wrapAsync(listingcontroller.updateListing),
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingcontroller.destroyListing));

//edit
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingcontroller.renderEditForm),
);
//filter

router.get("/category/:category", wrapAsync(listingcontroller.filterListings));



module.exports = router;
