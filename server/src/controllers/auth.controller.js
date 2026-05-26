import User from "../models/User.js"
import { comparePassword, generateAccessToken, generateRefreshToken, hashPassword, hashToken, setRefreshCookie } from "../utils/jwt.utils.js"

const register= async (req,res)=>{
    const {name , email , password}= req.body

    if(!name || !email ||!password){
        return res.status(400).json({
            message: "Enter all credentials"
        })
    }

    const hashedPassword=await hashPassword(password)

    const isUserAlreadyExist= await User.findOne({email})
    if(isUserAlreadyExist) return res.status(403).json({message: "user already exist"})

    const user = await User.create({name,email,password:hashedPassword})
    
    const refreshToken= generateRefreshToken(user._id)
    const accessToken= generateAccessToken(user._id)

    const hashRefreshToken= await hashToken(refreshToken)

    user.refreshToken= hashRefreshToken
    await user.save()

    setRefreshCookie(res,refreshToken)

    return res.status(201).json({
        success: true,
        message: "user registered successfully",
        user,
        accessToken
    })

}

const login= async (req,res)=>{
    const {email , password} = req.body

    if(!email || !password) return res.status(400).json({message: "All credentials are mandatory"})

    const user= await User.findOne({email}).select("+password")
    if(!user){
        return res.status(400).json({
            message: "user does not exist"
        })
    }

    const isPasswordCorrect= await comparePassword(password,user.password)
    if(!isPasswordCorrect) {
        return res.status(403).json({
            message: "Wrong password"
        })
    }
    user.password= undefined
    const accessToken= await generateAccessToken(user._id)
    const refreshToken= await generateRefreshToken(user._id)

    const hashedRefreshToken= await hashToken(refreshToken)
    setRefreshCookie(res, refreshToken)

    user.refreshToken= hashedRefreshToken
    await user.save()

    return res.status(200).json({
        message: "user loggedIn succesfully",
        user,
        accessToken
    })
}