const express = require('express');
   const mongoose = require('mongoose');
    const session = require('express-session'); 
    const passport = require('passport');
     const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/rental')
 .then(() => console.log("MongoDB Connected")) 
 .catch(err => console.log(err));

const User = require('./models/user');

// new
// const TENENT  = require("./models/TENENT")


// passport.use(TENENT.createStrategy());
//  passport.serializeUser(TENENT.serializeUser());
//  passport.deserializeUser(TENENT.deserializeUser());

// yha tk
 app.set('views', __dirname + '/views');
 app.set('view engine', 'ejs');
 app.use(express.urlencoded({extended:true}));
app.use(express.static(__dirname + '/public'));

  app.use(session({
     secret: 'secretKey123', 
     resave: false,
      saveUninitialized: false }));

   app.use(passport.initialize());
    app.use(passport.session());

passport.use(User.createStrategy());
 passport.serializeUser(User.serializeUser());
 passport.deserializeUser(User.deserializeUser());

const indexRoutes = require('./routes/index');
 app.use('/', indexRoutes);

module.exports = app;