const express = require("express");
const router = express.Router();
const passport = require("passport");
const LocalStrategy = require("passport-local");
const session = require("express-session");
const User = require("../models/User");
const {isAuth} = require("../../middleware")

const sessionConf = {
  name:process.env.SESSION_NAME,
  secret:process.env.SESSION_SECRET,
  resave:false,
  saveUninitialized:true,
  cookie:{
    httpOnly:true,
    expires:Date.now()+1000*60*60*24*7
  }
}

router.use(session(sessionConf));
router.use(passport.initialize());
router.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

router.get("/signin",isAuth,(req,res)=>{
  res.render("../views/auth/signin");
})

router.post("/signin",isAuth,passport.authenticate("local", { failureRedirect: "/signup"}), (req, res, next) => {
    res.redirect("/dashboard");
})

router.get("/signup",isAuth,(req,res)=>{
  res.render("../views/auth/signup");
})

router.post("/signup",isAuth,async (req, res) => {
    try {
        const { name, username, email, password } = req.body;
        const existingUser = await User.findOne({ $or: [{ email }, { name }] });
        if (existingUser) {
            return res.redirect("/signup");
        }
        const user = new User({ email, name, username });
        const registeredUser = await User.register(user, password);
        req.login(registeredUser, err => {
            if (err) return next(err);
            res.redirect('/dashboard');
        })
    }
    catch (ex) {
        console.log("error", ex.message);
        res.redirect("/signup");
    }
})


router.get('/logout', (req, res) => {
  req.session.destroy(error => {
    if(error) {
      console.log(error);
      res.send('Error loggin out');
    } else {
      res.redirect('/')
    }
  })
});

module.exports = router;