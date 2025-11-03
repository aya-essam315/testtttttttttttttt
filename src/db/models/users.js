
import {Schema, model} from "mongoose";


const userSchema = new Schema({
    fname:String,
    lname:String,
    email:String,
    pass:String,

})


export const UserModel = model("User", userSchema)