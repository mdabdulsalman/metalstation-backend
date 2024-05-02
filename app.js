const express = require('express'); 

const app = express(); 

const cors = require('cors'); 
//middlewares 
app.use(express.json());  

app.use(cors()); 


const routes = require('./routes/index'); 

app.use('/',routes)





module.exports = app;  
