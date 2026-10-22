require('dotenv').config();
// console.log(process.env.CLOUD_API_SECRET);
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const listing = require('./models/listing.js'); //not use
const path=require('path');
const methodOverride=require('method-override');
const ejsMate=require('ejs-mate');
const wrapAsync= require('./utils/wrapAsync.js'); //not use
const ExpressError=require('./utils/ExpressError.js');
const {listingSchema,reviewSchema}=require('./schema.js'); //not use in this file
const Review = require('./models/reviews.js'); // same like above, not use in this file
const session=require('express-session');
const flash=require('connect-flash');
const passport=require('passport');
const LocalStrategy=require('passport-local');
const User=require('./models/users.js');

const listings=require('./routes/listing.js');
const reviews=require('./routes/review.js');
const users=require('./routes/users.js');

app.engine('ejs',ejsMate);
app.use(methodOverride('_method'));
app.set('view engine', 'ejs');
app.set('views',path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

const sessionOptions={
    secret: 'mysupersecretcode',
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now() +7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true,
    }
};
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser()); // user info is stored in  session
passport.deserializeUser(User.deserializeUser());// user info is removed from  session

// app.get('/demouser',async(req,res)=>{
//     let fakeUser=new User({
//         email: 'demo@example.com',
//         username: 'demoUser'
//     });

//     const userRegistered=await User.register(fakeUser,"demoPassword"); //2nd para is password
//     res.send(userRegistered);
// });
    


main().then(() => {
    console.log('Connected to MongoDB');
}).catch(err => { 
    console.error(err);
});


async function main(){
    await mongoose.connect('mongodb://localhost:27017/wonderlust');
};


app.use((req,res,next)=>{
    res.locals.success=req.flash('success');
    res.locals.error=req.flash('error');
    res.locals.currUser=req.user; //this will make the user available in all the templates. store in local varible
    next();
});

app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);
app.use("/",users);
// app.get('/', (req, res) => {
//     res.send('working');
// });

app.all("/{*splat}",(req,res,next)=>{
    next(new ExpressError('Page Not Found',404));
});

app.use((err,req,res,next)=>{
    let{message="internal Server Error!!!",statusCode=500}=err;
    res.status(statusCode).render("listings/error.ejs",{message});
});



app.listen(8080,() => {
    console.log('Server is running on port 8080');
});