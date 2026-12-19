import 'dotenv/config'
import {db} from "../prisma/db"
import  express, { Router }   from "express"

const userRoutes=Router()

userRoutes.get("/signup", async (req,res)=>{
    
})
userRoutes.post("/page", async(req,res)=>{
    
})
userRoutes.delete("/delete", async(req,res)=>{
    
})
export default userRoutes