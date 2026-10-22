const listing = require('../models/listing.js');
const Review = require('../models/reviews.js');

module.exports.createReview=async(req,res)=>{
    let listings= await listing.findById(req.params.id);
    let newreview= new Review(req.body.review);
    newreview.author=req.user._id; // add the author field to the review with the value of the user id of the user that is logged in
    listings.reviews.push(newreview);

    await newreview.save();
    await listings.save();
    req.flash('success',"Successfully made a new review!");
    console.log("saved");
    res.redirect(`/listings/${listings._id}`);
};


module.exports.destroyReview=async(req,res)=>{
    let{id,reviewId}=req.params;

    await listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash('success',"Successfully deleted the review!");
    res.redirect(`/listings/${id}`);
};
