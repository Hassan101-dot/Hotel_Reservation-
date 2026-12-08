import Joi from "joi";

export let usershcema = Joi.object({
    name : Joi.string().min(3).max(80).trim().required(),
    email: Joi.string().email().lowercase().trim().required(),
    password : Joi.string().required().min(8).max(72).pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .messages({
      "string.pattern.base": "Password must contain at least one letter and one number",
    }),
    role: Joi.string().valid("manager","receptionist").default("receptionist"),
    isActive : Joi.boolean().default(true)
}).unknown(false)

