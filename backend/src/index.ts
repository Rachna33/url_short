import express from "express"
import {db} from './prisma/db.js'
import { todo } from "node:test"


// async function createUser(){
//     const user=await db.orm.public.User
//     .where((u)=>u.email.eq('meow@gmail.com'))
//     .include('todos').first();
//     const see= await db.sql.public.User.select('email').build()
//     console.log(user)
//     console.log(db.toSql(see))
// }
// createUser()

