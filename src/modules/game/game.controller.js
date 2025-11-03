
import { Router } from "express";

const router = Router();

router.get("/sayAjoke", (req,res)=>{
    res.send("a joke!")
})

router.get("/sayAqoute", (req,res)=>{
    res.send("والقول تحقره وقد ينمي")
})

router.get("/sayAjwether", (req,res)=>{
    res.send("جاف شتاء")
})

router.get("/sayhello", (req,res)=>{
    res.send("hello")
})

export default router;