
import Joi from "joi";

export let loginSchema = Joi.object({
    email : Joi.string().email().lowercase().trim().required(),
    password : Joi.string().required(),
}).unknown(false);

export let changePasswordSchema = Joi.object({
    currentPassword : Joi.string().required(),
    newPassword : Joi.string().min(8).max(72).pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/).required()
    .messages({
        "string.pattern.base": "Password must contain at least one letter and one number"
    })
}).unknown(false);