//import routes
import express from 'express'
import { Router } from 'express'
import userRoutes from './routes/userRoutes.js'
import pageRoutes from './routes/pageRoutes.js'

const app= express()
app.use(express.json())
 app.use("/api/user",userRoutes)
app.use("/api/page",pageRoutes)
 

app.listen(3000)

