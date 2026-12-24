import successResponse from "../responseHandlers/successHandler.js"
import User from "../Models/userModel.js"
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'



dotenv.config()
const signupController = async(req,res) => {
    try {
       const body = req.body

       const user = new User(body)
       await user.save()


        successResponse(200,true,"user added successfully",undefined,undefined,res)
    } catch (error) {
        res.status(400).json({
            "status":"true",
            "message":error.message
        })
    }
}


const loginController = async (req,res,next) => {
    try {
        const body = req.body
       const user = await User.findOne({email:body.email})
        
       if(!user){
          return res.status(400).json({
            "status":"true",
            "message":"invalid credintials"
        })
       }

       if(user.password != body.password){
        return res.status(400).json({
            "status":"true",
            "message":"invalid credintials"
        })
       }
       

     const token = jwt.sign({
             id:user._id,
             email:user.email 
    },process.env.JWT_SECRET_KEY, { expiresIn: '5h' });
       


       successResponse(200,true,"login successfully",undefined,token,res)
    } catch (error) {
        res.status(400).json({
            "status":"true",
            "message":error.message
        })
    }
}





const userController = async (req,res) => {
       try {
           
       const currentUser = req.user
       const user = await User.findOne({email:currentUser.email})
        

       if(!user){
            return  res.status(404).json({
        "status": "false",
        "message": "user not found"
       })
       }

       res.status(200).json({
        "status": "true",
        "users": user
       })
       } catch (error) {
         res.status(400).json({
        "status": "false",
        "message":error.message
       })
       }
}


const updateUserController = async(req,res,next) => {
       try {
        
          const updateUser = await User.findByIdAndUpdate(req.user.id, req.body)

        res.status(200).json({
              "status":"true",
              "message":"updated successfully"
        })

       } catch (error) {
               res.status(400).json({
              "status":"false",
              "message":error.message
        })
       }
}





export {signupController , loginController ,userController ,updateUserController}