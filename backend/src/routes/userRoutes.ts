import 'dotenv/config'
import {db} from "../prisma/db.js"
import  express, { Router }   from "express"
import { userSchema, type urlSchema } from '../validation.js'
import { error } from 'node:console'
import {z} from 'zod'
import jwt from 'jsonwebtoken'
import {JWT_PASSWORD} from '../config.js'
import  argon2  from 'argon2'
import auth from './authMiddleware.js'

const userRoutes=Router()

userRoutes.post("/signup", async (req,res)=>{
    const parsedBody=userSchema.safeParse(req.body)

    if(!parsedBody.success){
        return res.status(411).json({
            message: "Incorrect data",
            error: z.flattenError(parsedBody.error).fieldErrors
        })
    }
    const{email,passwordHash}= parsedBody.data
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
        .select('id', 'email')
        .create({email:newEmail, passwordHash:password})
        return res.status(200).json({
            message: "user signed Up"
        })

    }
    catch(e:any){
        if(e.code==='P2002' || e.code==='23505'){
            return res.status(403).json({
                message: "email already exists",
                fieldErros: {email:['email already exists']}
            })
        }
        return res.status(500).json({
            message: "internal server error"
        })
    }
    
    
})
userRoutes.post("/signin", async(req,res)=>{
    const parsedBody= userSchema.safeParse(req.body)

    // if(!parsedBody.success){
    //     return res.status(411).json({
    //         message:"Incorrect data",
    //         error: z.flattenError(parsedBody.error).fieldErrors
    //     })
    // }

    const {email, passwordHash}= req.body
    const newEmail= email.trim().toLowerCase();

    if(!email || !passwordHash){
        return res.status(411).json({
            message: "field is empty"
        })
    }

    //finding user
    const findUser= await db.orm.public.User
    .where((u)=>u.email.eq(newEmail)).first()

    //if user doesn't exists
    if(!findUser){
        return res.status(401).json({
            message: "Users doesn't exists!"
        })
    }

    try{
        const isPassword= await argon2.verify(findUser.passwordHash,passwordHash )
        
        //if pasword is correct
        if(isPassword){
            const token= jwt.sign({id:findUser.id},JWT_PASSWORD,{expiresIn:'7d'})
            res.cookie("token", token,{
                httpOnly:true,
                secure:process.env.NODE_ENV=="production",
                sameSite: process.env.NODE_ENV=== 'production' ? 'none' : 'lax',
                maxAge: 7*24*60*60*1000
            })
            res.status(200).json({
                message: "signed in successfully"
            })
        }else{
            res.status(403).json({
                message: "Invalid credentials"
            })
        }

    }catch(e){
        res.status(500).json({
            message: "Internal server error"
        })
    }


})
userRoutes.get("/me",auth, async(req,res)=>{
    
    
})
export default userRoutes