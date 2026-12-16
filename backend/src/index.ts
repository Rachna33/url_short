//import routes
import express from 'express'
import { Router } from 'express'
import userRoutes from './routes/userRoutes'
import pageRoutes from './routes/pageRoutes'

const app= express()

 app.use("/api/user",userRoutes)
app.use("/api/page",pageRoutes)
 