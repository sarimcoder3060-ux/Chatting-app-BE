import express from 'express'
import { verifyUser } from '../middlewares/middlewares.js'
import { getMessageWithId, sendMessage } from '../Controllers/messageControllers.js'

const messageRoute = express.Router()

messageRoute.post("/send",verifyUser,sendMessage)
messageRoute.get("/:messageId",getMessageWithId)


export default messageRoute