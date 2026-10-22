const listing = require('../models/listing.js');

module.exports.index=async (req,res)=>{

    const alllisting=await listing.find({});
    res.render('listings/index.ejs',{alllisting});
};

module.exports.renderNewForm=(req,res)=>{

    res.render('listings/new.ejs');
};

module.exports.showListing=async (req,res)=>{

    const {id}=req.params;
    const list = await listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!list){
        req.flash('error',"Cannot find that listing!");
        res.redirect('/listings');
    }else{
     console.log(list);   
    res.render('listings/show.ejs',{list});
    }
};

module.exports.CreateListing=async (req,res,next)=>{

    // if(!req.body.listing){
    //     throw new ExpressError('Invalid Listing Data',400);
    // }
    const url=req.file.path;
    const filename=req.file.filename;
    const newlisting= req.body.listing;
    const list= new listing(newlisting);
    list.owner=req.user._id; // add the owner field to the listing with the value of the user id of the user that is logged in
    list.image={url,filename}; // add the image field to the listing with the value of the url of the image that is uploaded
    console.log(list);
    await list.save();
    req.flash('success',"Successfully made a new listing!");
    res.redirect(`/listings`);

};

module.exports.RenderEditForm=async (req,res)=>{

    const {id}=req.params;
    const list = await listing.findById(id);
    if(!list){
        req.flash('error',"Cannot find that listing!");
        res.redirect('/listings');
    }
    let originalimage=list.image.url;
    originalimage=originalimage.replace("/upload","/upload/h_300,w_300"); // replace the /uploads/ with /upload/w_300,h_300,c_fill,g_auto/ to resize the image to 300x300 and crop it to fill the area and center it
    res.render('listings/edit.ejs',{list,originalimage});
    
};

module.exports.UpdateListing=async (req,res)=>{ // wrapAsync is used to handle the error in async function and pass it to the error handler middleware
        if(!req.body.listing){
        throw new ExpressError('Invalid Listing Data',400);
    }
    let {id}=req.params;
    let list = await listing.findByIdAndUpdate(id,{...req.body.listing});

    if(typeof req.file !== "undefined"){ // check if the file is uploaded or not
            let url=req.file.path;
            let filename=req.file.filename;
            list.image={url,filename}; // add the image field to the listing with the value of the url of the image that is uploaded
            await list.save();
    }
    req.flash('success',"Successfully updated the listing!");
    res.redirect('/listings/');
};

module.exports.DestroyListing=async (req,res)=>{
    const {id}=req.params;
    await listing.findByIdAndDelete(id);
    req.flash('success',"Successfully deleted the listing!");
    res.redirect('/listings/'); 
};