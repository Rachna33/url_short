import express from "express"
import {db} from './prisma/db'

const app=express()
app.use(express.json())

app.get("/home", async(req,res)=>{
    res.status(200).json({
        message: "helloo"
    })
})

app.post("/metadata", async(req,res)=>{
    await db.orm.public.User.create({
        email: 'alice@example.com',
        name: 'Alice',
    })
})

app.listen(3000)