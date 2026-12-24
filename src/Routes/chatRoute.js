import express from 'express'
import { creatOrGetChat, getChatWithId, myChats } from '../Controllers/chatControllers.js'
import { verifyUser } from '../middlewares/middlewares.js'

const chatRoute = express.Router()

chatRoute.post("/create",verifyUser,creatOrGetChat)
chatRoute.get("/myall",verifyUser,myChats)
chatRoute.get("/:chatId",getChatWithId)


export default chatRoute