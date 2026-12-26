
import 'dotenv/config'

import {db} from "../prisma/db.js"
import  express, { Router }   from "express"
import auth from './authMiddleware.js'
import { urlSchema } from '../validation.js'
import z from 'zod'
const pageRoutes=Router()

pageRoutes.post("/content", auth,  async(req,res)=>{
   const contentBody= urlSchema.safeParse(req.body)
   if(!contentBody.success){
      res.status(411).json({
         message:"invalid input",
         error: z.flattenError(contentBody.error).fieldErrors
      })
   }
   const {original_url,custom_alias,expiration_date}= req.body
   const userId= req.id
   try{
      //if the parsed body is ok
      
     
   }catch(e){

   }

   
})

pageRoutes.get("/", auth, async(req,res)=>{

})

pageRoutes.put("/update", auth, async(req,res)=>{
   
})
export default pageRoutes