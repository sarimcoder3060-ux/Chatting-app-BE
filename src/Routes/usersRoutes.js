import express from 'express'
import { getAllController, getUserWithId, searchUser } from '../Controllers/usersController.js'

const usersRoute = express.Router()

usersRoute.get("/all",getAllController)
usersRoute.post("/search",searchUser)
usersRoute.get("/:userId",getUserWithId)


export default usersRoute