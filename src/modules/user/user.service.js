
import {UserModel} from "../../db/models/users.js"
export const signup = async(req , res , next)=>{
    const {fname, lname, email, pass} = req.body;

    const user = await UserModel.findOne({email})
    if(user){
        return res.json({
            message:"user is already exists",
            user
        })
        
    }

    const newUser = await UserModel.create( {fname, lname, email, pass})
      return res.json({
            message:"done",
            newUser
        })


}