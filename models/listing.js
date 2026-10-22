const mongoose =require('mongoose');
const review = require('./reviews.js');
const { listingSchema } = require('../schema');


const Schema=mongoose.Schema;

const listingschema= new Schema({

    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{

        url:String,
        filename:String,
        // // default image if no image is provided
        // default:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJhdmVsJTIwcGhvdG98ZW58MHx8MHx8&w=1000&q=80",
        // type:String,
        // //image is provided but empty string, then set default image
        // set:(v) => v===""? "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJhdmVsJTIwcGhvdG98ZW58MHx8MHx8&w=1000&q=80":v
    },
    price:{ type:Number },
    location:{ type:String },
    country:{ type:String },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:'Review',
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:'User',
    }
    
});


listingschema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await review.deleteMany({_id:{$in:listing.reviews}});
    }
});

const listing=mongoose.model('listing',listingschema);

module.exports=listing;