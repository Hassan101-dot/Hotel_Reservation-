import { Router } from "express";
import { userCreate } from "./user.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { auth } from "../../middleware/auth.middleware.js";
import { authorize } from "../../middleware/authorize.middleware.js";

export let userRoute = Router();

// ✅ ترتيب الميدل ويرز مهم جداً: الأول auth عشان يجيب اليوزر، وبعدين authorize
userRoute.post("/", asyncHandler(auth), authorize("admin"), asyncHandler(userCreate));