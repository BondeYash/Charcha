import express from 'express'
import authRoutes from './src/routes/app.route.js'
import messageRoutes from './src/routes/message.route.js'
import connectDB from './src/lib/db.js'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { app, server } from "../backend/src/lib/socket.js";
// import { connect } from 'mongoose'


dotenv.config()

app.use(cors({origin:"http://localhost:5173" , credentials: true}))
connectDB()
app.use(cookieParser())

app.use(express.json())
app.use('/api/auth' , authRoutes)
app.use('/api/messages' , messageRoutes)

server.listen(process.env.PORT, () => {
  console.log("Server is running on port 3000")
})