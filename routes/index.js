const express = require('express');
   const router = express.Router();
    const passport = require('passport');
     const User = require('../models/user');
      const Tenant = require('../models/tenant');
      const TENENT = require('../models/TENENT');
      const TENENTM = require('../models/TENENTM')


      function ensureAuthenticated(req,res , next){
        if(req.isAuthenticated&&req.isAuthenticated()){
          return next();
        }
        res.redirect('/login');
      };

      router.get('/',(req,res)=>{
        res.render('index');
      });

router.get('/register', (req, res) =>
   { res.render('register'); });

router.post('/register', (req, res) =>
   { const { username, fullName, email, password } = req.body; 
const newUser = new User({ username, fullName, email });

User.register(newUser, password, (err, user) =>
   { if (err) return res.send("Error: " + err.message);

     passport.authenticate('local')(req, res, () =>
       { res.redirect('/tenants');
        
       }); 

      }); 
    
    });

    // for tenent deshboard register and login


router.get('/TENENT', (req, res) =>
   { res.render('TENENT'); });


router.post('/TENENT', (req, res) =>
   { const { username, fullName, email, password } = req.body; 
const newTENENT = new TENENT({ username, fullName, email });

TENENT.register(newTENENT, password, (err, user) =>
   { if (err) return res.send("Error: " + err.message);

     passport.authenticate('local')(req, res, () =>
       { res.redirect('/TENENTSDATA');
        
       }); 

      }); 
    
    });


    

 router.get('/loginTENENT', (req, res) =>
   { res.render('loginTENENT');

    });



router.post('/loginTENENT', passport.authenticate('local', {
   successRedirect: '/TENENTSDATA', 
  failureRedirect: '/loginTENENT' }));




 router.get('/TENENTSDATA', async (req, res) => 
  { if
     (!req.isAuthenticated()) 
     return res.redirect('/loginTENENT'); 
     const TENENT = await TENENTM.find({ TENENT: req.user._id }); 
     res.render('TENENTSDATA', {TENENT  } );

  })



     

  router.post('/TENENTSDATA',ensureAuthenticated, async (req, res) =>
     { const newTENENT = new TENENT({ 
      name: req.body.name,
       phone: req.body.phone, 
       email:req.body.email,
       username:req.body.username,
      profileImage: req.body.profileImage,
          TENENT: req.user._id }); 

          const saved = await newTENENT.save();
           await TENENT.findByIdAndUpdate(req.user._id, 
            { $push: { TENENTDATA: saved._id } });
             res.redirect('/TENENTSDATA'); });



// yah aatak hai new 








 router.get('/login', (req, res) =>
   { res.render('login');

    });



router.post('/login', passport.authenticate('local', {
   successRedirect: '/tenants', 
  failureRedirect: '/login' }));




 router.get('/logout', (req, res) =>
   { req.logout(err => { if (err) return res.send("Logout error");
     res.redirect('/login');
     });
     });




 router.get('/tenants', async (req, res) => 
  { if
     (!req.isAuthenticated()) 
     return res.redirect('/login'); 
     const tenants = await Tenant.find({ admin: req.user._id }); 
     res.render('tenant', { tenants }); });



 router.get('/tenants/new', ensureAuthenticated,(req, res) =>
   { if (!req.isAuthenticated()) 
    return res.redirect('/login'); 
   res.render('newTenant'); });



  router.post('/tenants',ensureAuthenticated, async (req, res) =>
     { const tenant = new Tenant({ 
      name: req.body.name,
       phone: req.body.phone, 
       roomNumber: req.body.roomNumber,
        rentAmount: req.body.rentAmount,
         dueAmount: req.body.dueAmount, 
         total:req.body.total,
         paidMonths: [],
          admin: req.user._id }); 

          const saved = await tenant.save();
           await User.findByIdAndUpdate(req.user._id, 
            { $push: { tenants: saved._id } });
             res.redirect('/tenants'); });




 router.get('/tenants/edit/:id',ensureAuthenticated, async (req, res) => 
  
  { const tenant = await Tenant.findOne({ _id: req.params.id, admin: req.user._id });
  if (!tenant) 
    return res.send("Not allowed");
   res.render('editTenant', { tenant }); });


 router.post('/tenants/update/:id', async (req, res) =>
   { await Tenant.findOneAndUpdate({ _id: req.params.id, admin: req.user._id },
     { name: req.body.name,
       phone: req.body.phone,
        roomNumber: req.body.roomNumber,
         rentAmount: req.body.rentAmount,
          dueAmount: req.body.dueAmount,
          total:req.body.total
         });
           res.redirect('/tenants'); });


 router.post('/tenants/delete/:id', async (req, res) => 
  { await Tenant.findOneAndDelete({ _id: req.params.id, admin: req.user._id }); 
 await User.findByIdAndUpdate(req.user._id,
   { $pull: { tenants: req.params.id } });
    res.redirect('/tenants'); });


module.exports = router;