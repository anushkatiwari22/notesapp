
const jwt = require("jsonwebtoken");
const {userModel} = require("../models/user");
const ValidateUser = async(req , res , next)=>{
    const token  = req.cookies.token; 
    if(!token){
        res.redirect("/login");  
    }
    else{
        const verified = jwt.verify(token,"mysecretkey");
        if(verified){
            const data = await userModel.findById(verified.id)
                
                    const user = {
                        name : data.name ,
                        id : data.id ,
                        email : data.email ,
                        bio : data.bio
                    }
                req.user = user;
            next();
        }
        else{
            res.redirect("/login");
        }
    }
}

const checktoken = (req , res , next)=>{
    const usertoken = req.cookies.token;
    if(!usertoken){
        next();
    } else {
        if(verifytoken(usertoken)){
            res.redirect("/home");
        }
        else{
            next();
        }
    }
}


function verifytoken(token){
    const verified = jwt.verify(token ,  "mysecretkey")
    console.log(verified);
    
    if(verified){
        return true;
    }
    return false;
}
module.exports = {ValidateUser , checktoken};