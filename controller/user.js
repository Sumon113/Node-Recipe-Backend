const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userSignUp = async(req,res)=>{
    const {email,password} = req.body;
    if(!email || !password){
        return res.json({message:"Email and password is required"}).status(404);
    }
    let user = await User.findOne({email});
    if(user){
        return res.json({error:"Email is already exist"}).status(400);
    }
    const hashPwd = await bcrypt.hash(password,10);
    const newUser = new User({email,password:hashPwd});
    const response = await newUser.save();
    let token = jwt.sign({email,id:response._id},process.env.SECRET_KEY)
    return res.json({token,user:response}).status(200)
}

const userLogin = async(req,res)=>{
    const {email,password} = req.body;
    if(!email || !password){
        return res.json({message:"Email and password is required"}).status(404);
    }
    let user = await User.findOne({email});
    if(user && await bcrypt.compare(password,user.password)){
        let token = jwt.sign({email,id:user._id},process.env.SECRET_KEY)
        return res.json({token, user}).status(200)
    }
    else{
        return res.json({error:"Invalid user"}).status(404)
    }
}

const getUser = async(req,res)=>{
    const user = await User.findById(req.params.id);
    return res.json({email:user.email}).status(200)
}

module.exports={userSignUp,userLogin,getUser}