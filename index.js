const express = require("express");
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const uploadCloudRoutes = require('./routes/uploadCloud');
dotenv.config();
const app = express();
connectDB();


app.use(express.json());

app.get('/',(req,res)=>{
    res.send('deepak kumar');
});

app.use('/api',require('./routes/api'));
app.use('/api/upload/cloud', uploadCloudRoutes);

app.listen(3000,()=>{
    console.log(`server is running on ${process.env.PORT}`)
});