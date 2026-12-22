//import routes
import express from 'express'
import { Router } from 'express'
import userRoutes from './routes/userRoutes.js'
import pageRoutes from './routes/pageRoutes.js'
import cookiesParser from 'cookie-parser'
import cors from 'cors'

const app= express()
app.use(cors({
    credentials:true,
    origin: "http://localhost:5173"
}))
app.use(cookiesParser())
app.use(express.json())




app.use("/api/user",userRoutes)
app.use("/api/page",pageRoutes)
 

app.listen(3000)

