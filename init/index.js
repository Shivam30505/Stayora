const mongoose = require('mongoose');
const initdata = require('./data.js');
const listing = require('../models/listing.js');

main().then(() => {
    console.log('Connected to MongoDB');
}).catch(err => { 
    console.error(err);
});


async function main(){
    await mongoose.connect('mongodb://localhost:27017/wonderlust');
};

const initdb = async ()=>{

    await listing.deleteMany({});
    initdata.data=initdata.data.map((obj)=>({...obj,owner:"6ac66fc5acdbdd22fadaac28"})); // create a new array and add owner field to each object in the array with the value of the user id of the user that we created in the users collection
    await listing.insertMany(initdata.data);
    console.log("Database initialized with sample data");
}

initdb();