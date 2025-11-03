import * as userServices from "./user.service.js"
import { Router } from "express";

const router = Router()

router.post("/signup", userServices.signup)

export default router