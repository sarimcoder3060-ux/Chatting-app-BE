import successResponse from "../responseHandlers/successHandler.js"
import User from "../Models/userModel.js"
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import bcrypt from "bcryptjs"
import { v4 as uuidv4 } from 'uuid';
import { sendEmailOTP } from "../services/sendEmail.js"


dotenv.config()
const signupController = async(req,res) => {
    try {

    let body = req.body
 
    const user = new User(body)
    
    const otp = uuidv4().slice(0,4)

   const hashedPass = await bcrypt.hash(body.password, 12);
    user.password = hashedPass
   user.otp = otp
   user.otpExpiry = Date.now() + 300000
     await user.save()
    
    const returnSendEmail = await sendEmailOTP(user.email,otp)

    res.status(200).json({
        "status": "true",
        "message": `user added succesfully and ${returnSendEmail}`
    })
    } catch (error) {
        res.status(400).json({
            "status":"false",
            "message": error.message
        })
    }
}


const resendOtpController = async(req,res) => {
     try {

         let data = req.body

         const user = await User.findOne({email:data.email})

         if(!user){
               return res.status(404).json({
                    "status":"false",
                    "message":"user not found"
                })
            }
        

         user.otp = null;
         user.otpExpiry = null;

         const newOtp = uuidv4().slice(0,4)
         user.otp = newOtp
        const otpExpiry = Date.now() + 60000
         user.otpExpiry = otpExpiry
         
         const returnSendEmail = await sendEmailOTP(user.email,newOtp)
         await user.save()

          res.status(200).json({
        "status":"true",
        "message": "Otp resent"
       })
     } catch (error) {
        res.status(400).json({
        "status":"false",
        "message": error.message
       })
     }
}


const verifyOtpController = async(req,res) => {
         try {
            const data = req.body

            const user = await User.findOne({email:data.email})

            if(!user){
               return res.status(404).json({
                    "status":"false",
                    "message":"user not found"
                })
            }

             if(user.otpExpiry < Date.now()){
                return res.status(400).json({
                    "status":"false",
                    "message":"Otp expired"
                })
            }

            if(user.otp != data.otp){
               return res.status(400).json({
                    "status":"false",
                    "message":"wrong otp"
                })
            }
            

            user.otp = null;
            user.otpExpiry = null;
           
            user.isEmailVerified = true;
             await user.save()


            res.status(200).json({
                "status":"true",
                "message":"Email verified successfully"
            })
         } catch (error) {
              res.status(400).json({
            "status":"false",
            "message": error.message
        })
         }
}

const loginController = async (req,res) => {
    try {
        const body = req.body

        
       const user = await User.findOne({email:body.email})

       
       
       
       if(!user){
           return res.status(400).json({
               "status":"true",
               "message":"invalid credintialsss"
            })
        }


        const isMatchedPassword = await bcrypt.compare(body.password, user.password);

   
       if(!isMatchedPassword){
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



const forgotPassword = async (req, res, next) => {
  try {
    const sixthCharacterPass = uuidv4().slice(0, 6);
    const { email } = req.body;

    let user;
    if (email) {
      user = await User.findOne({ email: email });
    }

    if (!email) {
        return   res.status(400).json({
              "status":"false",
              "message": "email not found"
        })
    }

    const returnSendEmail = await sendEmailOTP(email, sixthCharacterPass);

    user.forgotPassword = sixthCharacterPass;

    await user.save();

    successResponse(
      200,
      true,
      "code sent to email successfully!",
      undefined,
      undefined,
      res,
    );
  } catch (error) {
     res.status(400).json({
              "status":"false",
              "message":error.message
        })
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { code, newPassword, confirmPassword, email } = req.body;

    let user;
    if (!code || !newPassword || !confirmPassword || !email) {
       return   res.status(400).json({
              "status":"false",
              "message": "all fields are required"
        })
    }

    if (email) {
      user = await User.findOne({ email: email });
    }

    if (code != user.forgotPassword) {
       return   res.status(400).json({
              "status":"false",
              "message": "invalid code"
        })
    }

    if (newPassword != confirmPassword) {
       return   res.status(400).json({
              "status":"false",
              "message": "New password and confirm password are not equal"
        })
    } else {
      const hashedPass = await bcrypt.hash(confirmPassword, 12);
      user.password = hashedPass;
      user.forgotPassword = null;
      await user.save();
    }

    return successResponse(
      200,
      true,
      "password updated successfully!",
      undefined,
      undefined,
      res,
    );
  } catch (error) {
        res.status(400).json({
              "status":"false",
              "message":error.message
        })
  }
};




export {signupController , loginController ,userController ,updateUserController,resendOtpController,verifyOtpController,forgotPassword,updatePassword}