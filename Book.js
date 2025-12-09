const mongoose = require("mongoose");

const bookschema = new mongoose.Schema({
    bookName : {type:String, required:true},
    bookId : {type: Number, required:true},
    publName : {type: String, required:true},
    dop : {type: Date, required:true},
    noofpages: {type: Number, required:true},
    cost : {type: Number, required:true}
})

module.exports=mongoose.model('Book',bookschema);