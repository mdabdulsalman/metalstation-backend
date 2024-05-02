const express = require('express'); 
const router = express.Router(); 

// importing routers 


// base root 
router.get('/',(req,res)=>{
    res.send('Hello👋')
})

module.exports = router ; 
