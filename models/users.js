const mongoose =require('mongoose');
const Schema=mongoose.Schema;
const passportLocalMongoose =require('passport-local-mongoose').default;


const userSchema=new Schema({ 
    email:{
        type:String,
        required:true,
    }
});
userSchema.plugin(passportLocalMongoose); //this will add username and password fields to the user schema and also add some methods to the user schema for authentication
//username and password fields are hashed and salted before saving to the database, so we don't need to worry about that.

const User=mongoose.model('User',userSchema);
module.exports=User;