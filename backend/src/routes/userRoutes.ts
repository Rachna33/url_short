import 'dotenv/config'
import {db} from "../prisma/db.js"
import  express, { Router }   from "express"
import { userSchema, type urlSchema } from '../validation.js'
import { error } from 'node:console'
import {z} from 'zod'
import { ca } from 'zod/locales'
import  argon2  from 'argon2'

const userRoutes=Router()

userRoutes.post("/signup", async (req,res)=>{
    const parsedBody=userSchema.safeParse(req.body)

    if(!parsedBody.success){
        return res.status(411).json({
            message: "Incorrect data",
            error: z.flattenError(parsedBody.error).fieldErrors
        })
    }
    const{email,passwordHash, name}= parsedBody.data
    const password= await argon2.hash(passwordHash)
    const newEmail= email.trim().toLowerCase()

    try{
        // check user exists
        const existingUser= await db.orm.public.User
        .where((u)=>u.email.eq(email)).first()
        if(existingUser){
            return res.status(409).json({
                message:"user already exists"
            })
        }

        //if not create one
        await db.orm.public.User
        .select('id', 'email', 'name')
        .create({email:newEmail, passwordHash:password, name})
        return res.status(200).json({
            message: "user signed Up"
        })

    }
    catch(e:any){
        if(e.code==='P2002' || e.code==='23505'){
            return res.status(403).json({
                message: "email already exists",
                fieldErros: {email:['email alaready exists']}
            })
        }
        return res.status(500).json({
            message: "internal server error"
        })
    }
    
    
})
userRoutes.post("/page", async(req,res)=>{
    
})
userRoutes.delete("/delete", async(req,res)=>{
    
})
export default userRoutes