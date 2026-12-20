import {z,date} from "zod"

export const userSchema= z.object({
    email : z.email(),
    name: z.string().trim().min(2).max(128).
    regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/),
    passwordHash: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/)
})

export const urlSchema= z.object({
    original_url: z.url().max(2048).refine((u)=>["http:","https:"]
    .includes(new URL(u).protocol),{
        message:"only https"
    }),
    short_url:z.string().min(3)
    .max(20)
    .regex(/^[a-zA-Z0-9_-]+$/).optional(),
    custom_alias:z.string().optional(),
    expiration_date:z.coerce.date().optional()
})

export type UrlSchema= z.infer<typeof urlSchema>
export type UserSchem=z.infer<typeof userSchema>