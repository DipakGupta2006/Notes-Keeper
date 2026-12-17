import express from "express"
import noteController from "../controllers/note.controller.js"
import authMiddleware from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/create", authMiddleware.protect , noteController.createNote)





export default router