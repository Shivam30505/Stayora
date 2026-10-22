const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { listingSchema, reviewSchema } = require('../schema.js');
const listing = require('../models/listing.js');
const { isLoggedIn, isOwner, validateListing } = require('../middleware.js');
const listingsController = require('../controllers/listings.js');
const multer = require('multer');
const {storage}= require('../cloudConfig.js');
const upload = multer({ storage }); // configure multer to store uploaded files in the 'uploads' directory

//show route of all listings
//add route
router.route('/')
    .get(wrapAsync(listingsController.index)



        // let samplelisting= new listing({
        //     title: "Sample Listing",
        //     description: "This is a sample listing.",
        //     price: 100,
        //     location: "Nashik, Maharashtra",
        //     country: "India",
        // });

        // await samplelisting.save();
        // console.log("sample saved");
        // res.send("sample saved");

    )
    .post(
        isLoggedIn,
        upload.single('listing[image]'),
        validateListing,
        wrapAsync(listingsController.CreateListing)
    );


//new route
router.get('/new', isLoggedIn, listingsController.renderNewForm);


//show route of particular listing
router.route('/:id')
    .get(wrapAsync(listingsController.showListing)
    )
    //update route
    .put(isLoggedIn,
        isOwner, // middleware function to check if the user is the owner of the listing
        upload.single('listing[image]'), // middleware function to handle file upload
        validateListing // use to validation of the data before updating it in the database
        , wrapAsync(listingsController.UpdateListing)
    )
    // delete route
    .delete(isLoggedIn, isOwner, wrapAsync(listingsController.DestroyListing)
    );

//edit route
router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(listingsController.RenderEditForm));


module.exports = router;