import { User } from "../../model/user.js";
import bcrypt from "bcryptjs";
import { AppError } from "../../utils/appError.js";
import  JWT  from "jsonwebtoken";

export let login = async (email,password)=>{
    let user = await User.findOne({email}).select("+password");

    if (!user){
        throw new AppError("Invalid email or password", 401)
    }

    if (!user.isActive){
        throw new AppError("Account is not Active", 401)
    }

    let isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch){
        throw new AppError("Invalid password",401)
    }

    let tocken = JWT.sign(
        {sub:user._id , role:user.role},
        process.env.JWT_SECRET,
        {expiresIn : process.env.JWT_EXPIRES_IN || "1h"}
    )

    return({
        accessTocken : tocken,
        tockenType : "bearer ",
        expriresin : process.env.JWT_EXPIRES_IN,
        user:{
            id:user._id,
            email:user.email,
            name:user.name,
            role:user.role,
        }
})
}

export let changePassword = async (userId , currentPassword , newPassword)=>{
    let user = await User.findById(userId).select("+password");

    if (!user){
        throw new AppError("user not found", 404);
    }
    let isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch){
        throw new AppError("current password is incorrect",401);
    }

    if (currentPassword === newPassword){
        throw new AppError("new password must be different from current" , 400);
    }

    user.password = newPassword;
    await user.save();
}