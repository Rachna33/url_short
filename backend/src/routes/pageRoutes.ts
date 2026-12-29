
import 'dotenv/config'

import {db} from "../prisma/db.js"
import  express, { Router }   from "express"
import auth from './authMiddleware.js'
import { urlSchema } from '../validation.js'
import z from 'zod'
import { generateUrl } from '../prisma/utils/generateUrl.js'
const pageRoutes=Router()

pageRoutes.post("/content", auth,  async(req,res)=>{
   const contentBody= urlSchema.safeParse(req.body)
   if(!contentBody.success){
      return res.status(400).json({
         message:"invalid input",
         error: z.flattenError(contentBody.error).fieldErrors
      })
   }
   const {original_url,custom_alias,expiration_date}= contentBody.data
   const userId= req.id
   
      //if the parsed body is ok
      //if theres a custom alias,then we dont need to check collision
      //case left: multiple url with same custom links but difff exp date
      //case closed: cant have same alias, @unique

      const times= custom_alias ? 1: 5

      for(let i=0;i<times;i++){
         try{
            const contentUrl= await db.orm.public.Url.create({
               original_url,
               custom_alias:  custom_alias ?? null,
               short_url: custom_alias ?? generateUrl(),
               expiration_date:expiration_date ?? null,
               userId
            })
            return res.status(200).json({
               message: "link",
               short_link: `${process.env.BASE_URL}/${contentUrl.short_url}`
            })
         }catch(e:any){
            if(e.code!=="P2002"){
               return res.status(500).json({
                  message:"something went error"
               })
            }
            if(custom_alias){
               return res.status(409).json({
                  message:"custom link already taken"
               })
            }
         }
      }

   return res.status(500).json({
      message:"internal server error"
   })
   
})

pageRoutes.get("/:shortCode", auth, async(req,res)=>{
   const getShortUrl= req.params.shortCode

   const findUrl= await db.orm.public.Url
   .where({short_url:getShortUrl})
   .first()

   try{
      if(!findUrl){
         return res.status(404).json({
            message:' link not found'
         })
      }

      if(findUrl.expiration_date && findUrl.expiration_date< new Date()){
         return res.status(410).json({
            message: "link has expired"
         })
      }

      //await db.orm.public.Url.where({id:findUrl.id}).updateFirst
      return res.redirect(302, findUrl.original_url)
   }catch(e){

   }
})

pageRoutes.put("/update", auth, async(req,res)=>{
   const contentBody= urlSchema.safeParse(req.body)
   const gege=

})
export default pageRoutes