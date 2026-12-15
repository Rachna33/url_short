//import routes
import express from 'express'
import { Router } from 'express'
import userRoutes from './routes/userRoutes'

const app= express()

 app.use("/api/user",userRoutes)

 