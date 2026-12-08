import  Jwt  from "jsonwebtoken";
import { AppError } from "../utils/appError.js";
import { User } from "../model/user.js";


export let auth = async (req,res,next)=>{
    let authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")){
        throw new AppError("Authentication required", 401);
    }

    let tocken = authHeader.split(" ")[1];

    let decoded;
    try{
        decoded = Jwt.verify(tocken,process.env.JWT_SECRET);

    }catch(err){
        throw new AppError("Invalid or expired tocken", 401);
    }

    let user = await User.findById(decoded.sub);

    if (!user){
        throw new AppError("User no longer exists", 401);
    }

    if (!user.isActive){
        throw new AppError("account is not Active", 401);
    }
    
    req.user = user;
    next();
}
