import z from "zod"

const userSchema= z.object({
    email : z.email(),
    name: z.string().trim().min(2).max(128).
    regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/)

})