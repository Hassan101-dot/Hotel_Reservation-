import { loginSchema,changePasswordSchema } from "./auth.validation.js";
import { AppError } from "../../utils/appError.js";
import * as authSevice from "./auth.service.js";



export let login = async (req,res) => {
    let {error,value} = loginSchema.validate(req.body, {abortEarly: false});
    if (error){
        let errors = error.details.map((err)=>{ return({field : err.path[0], messagre : err.message})});
        throw new AppError("validation failed", 400, errors);
    }
    let result = await authSevice.login(value.email,value.password);
    res.status(200).json({
        success : true,
        message : "login successful",
        data : result
    })
};

export let getMe = (req,res) => {
    let user = req.user;
    res.status(200).json({
        success: true,
        message : "User profile retrieved",
        data  : user
    })
}

export let changePassword = async (req,res)=>{
    let {error,value} = changePasswordSchema.validate(req.body,{abortEarly: false});
    if (error){
        let errors = error.details.map((err)=>{return({field : err.path[0], message : err.message})});
        throw new AppError("validtion failde",400,errors);
    }

    await authSevice.changePassword(req.user._id, value.currentPassword, value.newPassword);

    res.status(200).json({
        success: true,
        message : "password changed successfuly",
        data: {}
    })


}

