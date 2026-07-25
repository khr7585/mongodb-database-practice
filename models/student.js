const mongoose=require("mongoose");
const studentschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        min:18
    },
    email:{
        type:String,
        required:true,
        unique:true
    }
});
module.exports=mongoose.model("student",studentschema)