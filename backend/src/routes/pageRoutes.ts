
import 'dotenv/config'

import {db} from "../prisma/db.js"
import  express, { Router }   from "express"
import auth from './authMiddleware.js'
import { urlSchema } from '../validation.js'
const pageRoutes=Router()

pageRoutes.post("/content", auth,  async(req,res)=>{
   const contentBody= urlSchema.safeParse(req.body)

   
})

export default pageRoutes