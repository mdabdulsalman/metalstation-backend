const express = require('express'); 
const router = express.Router(); 

// importing routers 
const Auth = require('./auth/index');  

//authentication routes 
router.use('/auth',Auth); 


// base root 
router.get('/',(req,res)=>{
    res.send('Hello👋')
})

module.exports = router ; 
