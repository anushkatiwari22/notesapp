const express = require("express");
const router = express.Router()
const {userModel} = require("../models/user");
const jwt = require("jsonwebtoken")
const cookie = require("cookie-parser")
const {ValidateUser , checktoken} = require("./middleware");

router
.route("/signUp")
.get(checktoken , getSignUp)
.post(saveUser);


router
.route("/login")
.get(checktoken, getlogin)
.post(loginuser);

router
.route("/logout")
.get(logout);



function getSignUp(req , res) {
    return res.render("../views/signUp.ejs");
}

async function saveUser(req , res){
    const data = req.body;
    console.log(data);
    const userExist = await userModel.findOne({email : data.email});
    if(userExist){
         res.send("email already exists");
    }

    if(data.password != data.confirmPassword){
        res.send("passowrd and confirm password are not same");
    }
    const user = new userModel(data);
    await user.save();

    res.redirect("/login");
}

function getlogin(req , res) {
   return res.render("../views/login.ejs")
}


async function loginuser(req,res){
    const data = req.body;
    const db_data = await userModel.findOne({email : data.email});
    
    if(data.password == db_data.password){
        const usertoken = token(db_data)
        res.cookie("token" , usertoken , {httpOnly: true , maxAge : 60*60*24*1000})
        res.redirect("/home");
    }
    else{
        res.send("password is wrong")
    }
}


function logout(req, res) {
    res.clearCookie("token");
    res.redirect("/login");
    return;
}

function token(user){
        const token = jwt.sign(
        { id: user._id },
        "mysecretkey"
    );
    return token;
}


module.exports = router;
