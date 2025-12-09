const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');

const routers=require('./routes/routers');
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/books',routers);

const URL='mongodb://localhost:27017/books';
const port=5000;

mongoose.connect(URL)
.then(
    ()=>{
        console.log("MongoDB Connected");
        app.listen(port,()=>{console.log("Running on Port 5000")})
    }
)
.catch(err=>{
    console.log(err);
})