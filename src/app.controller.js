import userRouter from "./modules/user/user.controller.js"
import gameRouter from "./modules/game/game.controller.js"
import {connectDB} from "../src/db/connection.js"
export const bootsrtap = async (app, express)=>{
    app.use(express.json())

    app.use("/user", userRouter)
    app.use("/game", gameRouter)

    connectDB()
}

