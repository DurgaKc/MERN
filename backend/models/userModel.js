const mongoose = require("mongoose");

//create SChema
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        required:true,
    },
    age:{
        type:Number,
    },
    gender: {
    type: String,
    enum: ["male", "female", "other"], // optional: restrict values
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
},{timestamps:true});
//create Model
const User = mongoose.model('User',userSchema)

module.exports = User;