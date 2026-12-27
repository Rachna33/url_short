import {randomInt} from 'node:crypto'

const code ="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

export const generateUrl=()=>{
    let generatedUrl:string= ""
    for(let i=0;i<7;i++){
         generatedUrl+= code[randomInt(code.length)];
    }
    return generatedUrl;
}
