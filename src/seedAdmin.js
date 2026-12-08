import mongoose from "mongoose";
import dotenv from 'dotenv';
import { User } from "./model/user.js";

dotenv.config()

let seedAdmin = async () => {
    try{
        console.log(process.env.CONNECT_DATABASE);
        await mongoose.connect(process.env.CONNECT_DATABASE)
    let findAdmin = await User.findOne({role: "admin"})
    if (findAdmin){
        console.log("admin already exists")
        process.exit(0);
    }


    let admin = await User.create({
        name: "System Admin",
        email: "admin@gmail.com",
        password : "Admin123!",
        role : "admin",
        isActive: true
    })
    console.log("✅ Admin created successfully:");
    console.log(`📧 Email: ${admin.email}`);
    console.log(`🔑 Password: Admin123!`);
    process.exit(0);
    }    
    catch(err){
        console.log("the error is : ",err.message);
        process.exit(1);
    }
}

seedAdmin()