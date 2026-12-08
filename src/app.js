import { connction } from "./config/dataBase.js"
import { errorHandler } from "./utils/errorHandler.js"
import { userRoute } from "./modules/user/user.controller.js";
import { authRoute } from "./modules/auth/auth.routes.js";


export let bootstrap = async (app,express)=>{
    app.use(express.json())
    //connction database
    connction()

    // rautes end point
    app.use('/user',userRoute)
    app.use("/auth",authRoute)
    // handler error
    app.use(errorHandler)
}