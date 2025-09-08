import express from 'express'
import {signup , login , logout , updateProfile , checkUser} from '../controller/auth.controller.js'
import { protectRoute }from "../middleware/auth.middleware.js"

const app = express()
const router = express.Router()


router.post('/signup' , signup)

router.post('/login' , login)

router.post('/logout' , logout)

router.put('/update-profile' , protectRoute ,  updateProfile)

router.get('/check-user' , protectRoute ,  checkUser)

export default router