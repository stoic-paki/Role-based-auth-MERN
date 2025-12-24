import express from "express"
import dotenv from "dotenv"
import dbConnect from "./src/config/dbConnect.js"
import AuthRoutes from "./src/routes/AuthRoutes.js"
import UserRoutes from "./src/routes/UserRoutes.js"
// establishing the connection

dbConnect()

const app = express()

// middleware 

app.use(express.json())
app.use('/ping', (req, res)=>{
    res.status(200).json({message:"pong"})
})
//Routes

app.use("/api/auth", AuthRoutes)
app.use("/api/users", UserRoutes)

//start the server

const PORT = process.env.PORT || 7002

app.listen(PORT, ()=>console.log(`server is running at ${PORT}`))