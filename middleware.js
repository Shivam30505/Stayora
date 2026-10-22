const listing=require('./models/listing');
const Review=require('./models/reviews');
const ExpressError=require('./utils/ExpressError.js');
const {listingSchema,reviewSchema}=require('./schema.js');

module.exports.isLoggedIn=((req,res,next)=>{
        if(!req.isAuthenticated()){
            req.session.redirectUrl=req.originalUrl; //this will store the url that the user was trying to access before being redirected to the login page
            req.flash('error','You must be signed in first!');
            return res.redirect('/login');
        }

    next();
});



module.exports.saveRedirectUrl=(req,res,next)=>{// by default passport will redirect to the page that the user was trying to access before being redirected to the login page. but we want to redirect to the page that the user was trying to access before being redirected to the login page. so we will save the url in the session and then redirect to that url after login
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner=(async(req,res,next)=>{
    const {id}=req.params;
        let list= await listing.findById(id);
        if(!list.owner._id.equals(res.locals.currUser._id)){
            req.flash('error',"You do not have permission to do that!");
            return res.redirect(`/listings/${id}`);
        }
        next();
});

module.exports.isReviewer=(async(req,res,next)=>{
    const {id, reviewId}=req.params;
        let review= await Review.findById(reviewId);
        if(!review.author.equals(res.locals.currUser._id)){
            req.flash('error',"You do not have permission to do that!");
            return res.redirect(`/listings/${id}`);
        }
        next();
});

module.exports.validateListing=(req,res,next)=>{// middleware function to validate the data before saving it to the database

const result= listingSchema.validate(req.body); // Validate the request body against the listingSchema using Joi
    console.log(result);
    if(result.error){
        throw new ExpressError(result.error,400);
    }
    else{
        next();
    }

};

module.exports.validateReview=(req,res,next)=>{// middleware function to validate the data before saving it to the database

const result= reviewSchema.validate(req.body); // Validate the request body against the listingSchema using Joi
    
    console.log(result);
    if(result.error){
        throw new ExpressError(result.error,400);
    }
    else{
        next();
    }

};