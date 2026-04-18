import express from "express"
import { authRouter } from "./modules/index.js"
export function bootstrap(){
    const app = express()
    const port = 3000

    app.use("/auth" , authRouter)
    app.listen(port , ()=>{
        console.log("application is running on port",port)
    })
}