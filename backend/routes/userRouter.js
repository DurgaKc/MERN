const express = require("express");
const app = express();
const mongoose = require("mongoose");
const User = require('../models/userModel')
const router = express.Router();

router.post("/users", async(req,res)=>{
    const{name, email, age, gender, password} = req.body;


    try{
      const userData = await User.create({
        name:name,
        email:email,
        age:age,
        gender:gender,
        password:password,
    });
    res.status(201).json(userData)
    }
    catch(error){
    res.status(400).json(error.message)
    }
    
})
//get all user
router.get("/",async(req,res)=>{
    try{
        const showAll = await User.find();
        res.status(200).json(showAll);
    }catch(error){
        console.log(error);
        res.send(500).json({error:error.message});
    }
 res.send("api running at port 4000");
});

// get singleUser
router.get("/:id",async(req,res)=>{
    const {id} = req.params;
    try{
        const singleUser = await User.findById({_id:id});
        res.status(200).json(singleUser);
    }catch(error){
        console.log(error);
        res.send(500).json({error:error.message});
    }
 res.send("api running at port 4000");
});

// delete
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json(deletedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});


//update/put/patch
router.put("/:id",async(req,res)=>{
    const { id} = req.params;
    const { name, email, age, gender } = req.body;
    try{
        const updateUser = await User.findByIdAndUpdate (id, req.body,{
            
          new:true,
        });
        res.status(200).json(updateUser);
        }catch(error){
        console.log(error);
        res.status(500).json({error:error.message});
    }
 res.send("api running at port 4000");
});


module.exports = router;
