import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const registerUser = async(req,res) => {
    const {username,password} = req.body 
    if(!username){
        return res.status(400).json({message:"some fields are  empty"})
    }
    const userwithusername = await userModel.findOne({username})

    if(userwithusername){
        return res.json({message:"username already taken"})
    }
    const hashedPassword = await bcrypt.hash(password,10)
    
    const newUser = await userModel.create({username,password:hashedPassword})
    res.json({message:"user register successfull", username:newUser.username})
}

export const loginUser = async(req,res) => {
    const {username,password} = req.body 
    const user = await userModel.findOne({username})

    if(!user){
        return res.json({message:"you are not registerd"})
    }
    const verified = await bcrypt.compare(password,user.password)
    if(!verified){
        return res.json({message:"invalid credential"})
    }
    const token = jwt.sign(
        {userId:user._id, role:user.role },
    process.env.JWT_SECRET)
    res.json({message:"loged in successfull", token})
}