import express from 'express'
import { loginController, signupController, updateUserController, userController } from '../Controllers/authControllers.js'
import { verifyUser } from '../middlewares/middlewares.js'

const authRoute = express.Router()

authRoute.post("/signup",signupController)
authRoute.post("/login",loginController)

authRoute.get("/getme",verifyUser,userController)
authRoute.put("/update",verifyUser,updateUserController)

export {authRoute}