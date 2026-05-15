const express = require("express");
const router = express.Router();
const {ValidateUser , checktoken} = require("./middleware");
const {userModel} = require("../models/user")
router
.route("/profile/:userid")
.get(ValidateUser,getprofile)


async function getprofile(req, res){
    const userid = req.params.userid;
   return res.render("../views/userprofile.ejs" , {
    user : req.user })
}

module.exports = router;