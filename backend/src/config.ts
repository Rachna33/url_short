const jwt_password= process.env.JWT_PASSWORD
if(!jwt_password){
    throw new Error (" Password not in environment")
}
export const JWT_PASSWORD:string= jwt_password