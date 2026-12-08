import { User } from "../../model/user.js";
import { AppError } from "../../utils/appError.js";

export let userCreate = async (req,res)=>{
    let data = req.body;
    let finduser = await User.findOne({email: data.email})
    if (finduser){
        throw new AppError('email is used', 409)
    }

    let createu = await User.create(data)
    res.status(201).json({
  status: 'success',
  message: 'created',
  data: { User: createu },
})
}