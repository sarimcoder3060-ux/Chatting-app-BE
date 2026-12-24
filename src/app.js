import express from 'express'
import dotenv from 'dotenv'
import { authRoute } from './Routes/authRoutes.js'
import connectDb from './db/connectDb.js'

import usersRoute from './Routes/usersRoutes.js'
import chatRoute from './Routes/chatRoute.js'
import messageRoute from './Routes/messageRoute.js'
import helmet from "helmet"
import { xss } from 'express-xss-sanitizer'



dotenv.config()


const options = {
   allowedTags: ['h1']
}



export const app = express()
let port = process.env.PORT

app.use(express.json())
app.use(helmet())
app.use(xss(options))

app.get("/",(req,res) => {
    res.send("Hello world",)
})



app.use("/api/auth",authRoute)
app.use("/api/users",usersRoute)

app.use("/api/chat",chatRoute)
app.use("/api/message",messageRoute)

// app.listen(port,() => {
//     console.log(`server is listening on port ${port}`);
//     connectDb()
// })