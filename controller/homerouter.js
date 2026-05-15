const express = require("express");
const router = express.Router();
const {ValidateUser , checktoken} = require("./middleware");
const {notesmodel} = require("../models/notes")
const {userModel} = require("../models/user")


router
.route("/home")
.get(ValidateUser, gethome)

async function gethome(req , res){
    const userid = req.user.id;
    const notes = await notesmodel.find({}).populate("id");
    const filteredNotes = notes.filter((note)=> {
        return note.id._id.toString() == userid.toString()
    });
    // console.log(notes);

    res.render("../views/homepage.ejs" , {
        user : req.user ,
        notes : filteredNotes
    });
}


module.exports = router;