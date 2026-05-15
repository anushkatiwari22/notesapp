const express = require("express");
const app = express();
const authroutes = require("./controller/authroutes.js")
const homeroutes = require("./controller/homerouter.js")
const profileroutes =  require("./controller/profileroutes.js")
const updateroutes = require("./controller/updateroutes.js")
const addnotesrouter = require("./controller/addnotesrouter.js");
// const flash = require('connect-flash');
// const session = require('express-session');

const {connection} = require('./views/db.js') ; 
const cookieParser = require("cookie-parser");
connection();

app.use(express.urlencoded());
app.use(cookieParser());
app.use(express.json());

app.use("/" , authroutes);
app.use("/" , homeroutes);
app.use("/" , profileroutes);
app.use("/" , updateroutes);
app.use("/" , addnotesrouter);
// app.use(flash());

app.listen(3000 , ()=>{
    console.log("server listening");
    
})