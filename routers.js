const express = require('express');
const Book = require('../models/Book');

const router=express.Router();

router.post('/',async(req,res)=> {
    try{
        const {bookName, bookId, publName, dop, noofpages, cost}=req.body;
        if (!bookName||!bookId||!publName||!dop||!noofpages||!cost){
            return res.status(500).json({msg:"All fields are required"});
        }
        const newBook = new Book({bookName,bookId,publName,dop,noofpages,cost})
        await newBook.save();
    } catch (err){
        return res.status(500).json({msg:"ERROR"});
    }
});

router.get('/all',async(req,res)=>{
    try{
        const data=await Book.find({});
        console.log("Hiii");
        if (data){
            return res.status(500).json({msg:"Data Found",data:data});
        } else {
            return res.status(500).json({msg:"No Data found"});
        }
    } catch (err){
        return res.status(500).json({msg:"Error"});
    }
});

router.get('/:bookId',async(req,res)=>{
    try{
        const{bookId}=req.params;
        const user=await Book.find({bookId:bookId});
        if(!user){
            return res.status(500).json({msg:"Not Found"});
        }
        console.log(user);
        return res.status(500).json({msg:"Found",data:user});
    }catch(err){
        return res.status(500).json({msg:"Error"});
    }
});

module.exports=router;