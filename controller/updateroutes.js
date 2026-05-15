const express = require("express");
const { userModel } = require("../models/user");
const router = express.Router();
const {ValidateUser} =  require("./middleware");

router
.route("/profile/update")
.put(ValidateUser, updateinfo)

async function updateinfo(req , res){
    const data = req.body;
    const id = req.user.id;
    console.log(data);
    // const user = userModel.findOne({email : data.email});
    // if(!user){
    //     user.name = data.name
    //     user.bio = data.bio
    // }
    const user = await userModel.findByIdAndUpdate(id, {name: data.name, bio: data.bio});
    res.send("Updated");
}


module.exports = router