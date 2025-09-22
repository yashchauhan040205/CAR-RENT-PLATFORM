import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {

  const token = req.headers.authorization;
  // console.log(token);
  if(!token){
    return res.json({success: false ,message : "not authorized"})
  }

  try {
    const userId = jwt.decode(token, process.env.JWT_SECRET)
    // console.log(userId.userId);
    const userCheck = userId.userId;
    if(!userId){
      return res.json({success: false ,message : "not authorized"})
    }
    req.user = await User.findById(userCheck).select("-password")
    next();
  } catch (error) {    
    return res.json({success: false ,message : "not authorized"})
  }

}  