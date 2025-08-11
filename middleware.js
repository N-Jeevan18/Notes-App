module.exports.isAuth = (req,res,next)=>{
    if(req.isAuthenticated()){
        return res.redirect("/dashboard");
    }
    next();
}
module.exports.isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        return res.redirect("/signin");
    }
    next();
}