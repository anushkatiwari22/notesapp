const mongoose = require("mongoose");
 const connectionlink = "mongodb://localhost:27017/mydb"

const connection = ()=> {
    mongoose.connect(connectionlink) 
    .then(() =>{
        console.log("db connected");
    })
    .catch((err)=>{
        console.log(err);
    })
}

module.exports = {connection};