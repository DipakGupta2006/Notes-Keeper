import express from "express"
import noteController from "../controllers/note.controller.js"
import authMiddleware from "../middlewares/auth.middleware.js"

const router = express.Router()

router.get("/list", authMiddleware.protect, noteController.listNote)
router.post("/create", authMiddleware.protect , noteController.createNote)
router.put("/update/:id", authMiddleware.protect, noteController.updateNote)
router.delete("/delete/:id", authMiddleware.protect, noteController.deleteNote)
router.get("/list/:id", authMiddleware.protect, noteController.getNoteById)


export default router