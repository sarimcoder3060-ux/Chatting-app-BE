import express from 'express'
import { deleteUser, getAllController, getUserWithId, searchUser } from '../Controllers/usersController.js'
import { verifyUser } from '../middlewares/middlewares.js'

const usersRoute = express.Router()

usersRoute.get("/all",getAllController)
usersRoute.post("/search",searchUser)
usersRoute.get("/:userId",getUserWithId)
usersRoute.delete("/delete",verifyUser,deleteUser)


export default usersRoute