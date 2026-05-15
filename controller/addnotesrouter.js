const express = require("express");
const router = express.Router();
const {ValidateUser , checktoken} = require("./middleware");
const {userModel} = require("../models/user")
const {notesmodel} = require("../models/notes")

router
.route("/addnotes")
.get(getnote)
.post(ValidateUser , savenotes)


function getnote(req , res){
    res.render("../views/notespage.ejs");
}

async function savenotes(req , res){
    const data = req.body;
    // console.log(data);
    const user = req.user;
    const id = user.id;
    const notes = new notesmodel({id : id , notes : data.text});
    await notes.save();
    // res.redirect("/home");
    res.send("done");

}

module.exports = router;