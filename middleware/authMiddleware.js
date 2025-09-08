import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'

export const authMiddleware = async (req,res,next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if(!token) return res.status(401).json({message:"you are not logged in"})

            const verified = jwt.verify(token, process.env.JWT_SECRET);
            const user = await userModel.findById(verified.userId).select("-password");

            if(!user){
                return res.status(401).json({message:"user not found"})
            }
            req.user = user;
                next();
    } catch (error) {
        res.status(401).json({message:"invalid token", error:error.message})
    }
}

export const checkAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }
  next();
};


export const checkStaff = (req, res, next) => {
  if (req.user?.role !== "staff") {
    return res.status(403).json({ message: "Staff only" });
  }
  next();
};