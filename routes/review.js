const express = require("express");
const router = express.Router({ mergeParams: true });
const review = require("../models/review.js");
const listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {
  validatereview,
  isLoggedIn,
  isReviewAuthor,
} = require("../middleware.js");
const { createReview } = require("../controllers/reviews.js");
const reviewcontroller = require("../controllers/reviews.js");

//review

//post route

router.post(
  "/",
  isLoggedIn,
  validatereview,
  wrapAsync(reviewcontroller.createReview),
);

//delete review route
router.delete(
  "/:reviewid",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewcontroller.destroyReview),
);

module.exports = router;
