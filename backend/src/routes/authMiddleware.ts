import type {Request,Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "../config.js";


export const auth=(req:Request,res:Response, next: NextFunction)=>{
    const token= req.cookies.token
    if(!token){
        return res.status(401).json({
            message: "Unauthorised access"
        })
    }
    try{
        const decode= jwt.verify(token, JWT_PASSWORD) as {id:number}
        if(decode){
            req.id=decode.id
            next()
        }
    }catch(e){
        return res.status(403).json({
            message: "invalid token"
        })
    }

}

export default auth