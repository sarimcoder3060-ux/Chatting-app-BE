import express from 'express'
import { verifyUser } from '../middlewares/middlewares.js'
import { getMessagesWithId, sendMessage } from '../Controllers/messageControllers.js'

const messageRoute = express.Router()

messageRoute.post("/send",verifyUser,sendMessage)
messageRoute.get("/:chatId",getMessagesWithId)


export default messageRoute


