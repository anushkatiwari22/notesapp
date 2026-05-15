const mongoose = require("mongoose");
const {userModel} = require("./user");

const notesSchema = mongoose.Schema({
    id : {
       "type" : mongoose.Schema.Types.ObjectId ,
        "ref" : "userModel"
    } ,
    notes : {
        type : String
    }


} , {timestamps : true})


const notesmodel = new mongoose.model('notesmodel' , notesSchema);
module.exports = {notesmodel}