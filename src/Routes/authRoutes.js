import express from 'express'
import { forgotPassword, loginController, resendOtpController, signupController, updatePassword, updateUserController, userController, verifyOtpController } from '../Controllers/authControllers.js'
import { verifyUser } from '../middlewares/middlewares.js'

const authRoute = express.Router()

authRoute.post("/signup",signupController)
authRoute.post("/verify-email",verifyOtpController)
authRoute.post("/resend-otp",resendOtpController)

authRoute.post("/forgot-password", forgotPassword);
authRoute.post("/update-password", updatePassword);

authRoute.post("/login",loginController)

authRoute.get("/getme",verifyUser,userController)
authRoute.put("/update",verifyUser,updateUserController)
// authRoute.post("forgot-password",)


export {authRoute}