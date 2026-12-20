import 'dotenv/config'
import {db} from "../prisma/db"
import  express, { Router }   from "express"
import type { UrlSchema, UserSchem } from '../validation'

const userRoutes=Router()

userRoutes.get("/signup", async (req,res)=>{
    const parsedBody=req.body
    
})
userRoutes.post("/page", async(req,res)=>{
    
})
userRoutes.delete("/delete", async(req,res)=>{
    
})
export default userRoutes