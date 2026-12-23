
import 'dotenv/config'

import {db} from "../prisma/db.js"
import  express, { Router }   from "express"
import auth from './authMiddleware.js'
const pageRoutes=Router()

pageRoutes.post("/content", auth,  async(req,res)=>{
    
})

export default pageRoutes