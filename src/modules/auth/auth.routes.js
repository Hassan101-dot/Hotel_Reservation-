import { Router } from "express";
import { login,getMe,changePassword } from "./auth.controller.js";
import {asyncHandler}from "../../utils/asyncHandler.js"
import { auth } from "../../middleware/auth.middleware.js";
export let authRoute = Router();

authRoute.post("/login", asyncHandler(login) );
authRoute.get("/me", auth ,asyncHandler(getMe));
authRoute.patch("/change_password", asyncHandler(auth) ,asyncHandler(changePassword));

