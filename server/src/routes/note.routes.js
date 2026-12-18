import express from "express"
import noteController from "../controllers/note.controller.js"
import authMiddleware from "../middlewares/auth.middleware.js"

const router = express.Router()

router.get("/", authMiddleware.protect, noteController.dashboard)

router.get("/list", authMiddleware.protect, noteController.listNote)
router.post("/create", authMiddleware.protect , noteController.createNote)
router.put("/update/:id", authMiddleware.protect, noteController.updateNote)
router.delete("/delete/:id", authMiddleware.protect, noteController.deleteNote)
router.get("/list/:id", authMiddleware.protect, noteController.getNoteById)

router.patch("/pin/:id", authMiddleware.protect, noteController.pinTheNote)
router.patch("/archive/:id", authMiddleware.protect, noteController.archiveTheNote)

router.get("/archived", authMiddleware.protect, noteController.archivedNote)


router.get("/search", authMiddleware.protect, noteController.searchNote)
router.get("/tag", authMiddleware.protect, noteController.filterNotesByTag)
router.get("/sort", authMiddleware.protect, noteController.sortNotesBy)

router.get("/archived/search", authMiddleware.protect, noteController.searchArchivedNotes)
router.get("/archived/tag", authMiddleware.protect, noteController.filterArchivedNotesByTag)
router.get("/archived/sort", authMiddleware.protect, noteController.sortArchivedNotesBy)

export default router