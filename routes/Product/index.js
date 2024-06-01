const router = require('express').Router();


//importing product routes
const Product = require('./Product'); 

router.use('/',Product);
module.exports = router ; 
