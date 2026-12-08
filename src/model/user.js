import mongoose from "mongoose";
import bcrypt from "bcryptjs"; 

let userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [3, "minlegth is 3 chracter"],
        maxlength: [80, "maxlegth is 80 chracter"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please fill a valid email address']
    },
    password: {
        type: String,
        required: true,
        select: false,
        minlength: [8, "minlength is 8 character"]
    },
    role: {
        type: String,
        enum: ["admin", "manager", "receptionist"],
        default: "receptionist"
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

export let User = mongoose.model("useres", userSchema);