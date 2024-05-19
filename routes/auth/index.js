const express = require('express'); 
const router = express.Router(); 

//importing routes 
const UserRoutes = require('./UserAuth');
router.use('/user',UserRoutes); 

module.exports = router; 
