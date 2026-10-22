const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { listingSchema, reviewSchema } = require('../schema.js');
const listing = require('../models/listing.js');
const Review = require('../models/reviews.js');
const { isLoggedIn, isReviewer, validateReview } = require('../middleware.js');
const reviewController = require('../controllers/reviews.js');

//review post route
router.post('/', isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

//review delete route 

router.delete("/:reviewId", isLoggedIn, isReviewer, wrapAsync(reviewController.destroyReview));

module.exports = router;
