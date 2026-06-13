import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'name is required']
    },
    email: {
        type : String, 
        required: [true, "email is required"],
        unique: true
    },
    avatar: {
        type: String,
        default: ""
    },
    passwordHash: {
        type: String,
        select: false
    },
    refreshToken: {
        type: [String],
        default: [],
        select: false
    },
    authProvider: {
        type: String,
        enum : ['google',"local"],
        default: 'local'
    },
},{
    timestamps: true
})

const userModel= mongoose.model("user", userSchema)

export default userModel

