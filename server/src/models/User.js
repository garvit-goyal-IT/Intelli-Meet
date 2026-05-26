import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'name is required']
    },
    emailId: {
        type : String, 
        required: [true, "email is required"],
        unique: true
    },
    profilePicture: {
        type: String,
        default: ""
    },
    password: {
        type: String,
        select: false
    },
    refreshToken: {
        type: String,
        default: "",
        select: false
    }
},{
    timestamps: true
})

const userModel= mongoose.model("user", userSchema)

export default userModel

