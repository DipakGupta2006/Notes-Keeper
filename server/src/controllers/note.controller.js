import noteModel from "../models/note.models.js";


const createNote = (async (req, res) => {

    try {
        const { title, content, tags, color } = req.body

        const allowedTags = [
            "work", "personal", "study", "ideas", "todo", "important",
            "urgent", "finance", "health", "fitness", "shopping", "travel",
            "projects", "meetings", "general"
        ]

        const allowedColors = [
            "#FFFFFF", "#F28B82", "#FBBC04", "#FFF475", "#CCFF90",
            "#A7FFEB", "#CBF0F8", "#AECBFA", "#D7AEFB", "#FDCFE8",
            "#E6C9A8", "#E8EAED", "#FFD180", "#B9F6CA", "#FF8A80"
        ]

        if (
            typeof title !== "string" || !title.trim() ||
            typeof content !== "string" || !content.trim()
        ) {
            return res.status(400).json({
                message: "Title and content are required"
            })
        }

        if (
            tags !== undefined &&
            (!Array.isArray(tags) ||
                tags.some(tag => typeof tag !== "string" || !allowedTags.includes(tag)))
        ) {
            return res.status(400).json({
                message: "Tags must be an array of valid tags"
            })
        }

        if (
            color !== undefined &&
            (typeof color !== "string" || !allowedColors.includes(color.toUpperCase()))
        ) {
            return res.status(400).json({
                message: "Invalid note color"
            })
        }

        const note = await noteModel.create({
            user: req.user._id,
            title,
            content,
            tags,
            color
        })

        return res.status(201).json({ message: "Note created successfully", note })

    } catch (error) {
        console.error("Error creating note:", error)
        return res.status(500).json({ message: "Error creating note" })
    }

})


const listNote = (async (req, res) => {

    try {

        const notes = await noteModel.find({ user: req.user._id, isArchived: false })

        return res.status(200).json({
            message: "Note fetched sucessfully",
            notes
        })

    }
    catch (error) {
        console.error("Error fetching notes:", error)
        return res.status(500).json({
            message: "Error fetching notes"
        })
    }

})


const updateNote = (async (req, res) => {

    try {
        const noteId = req.params.id
        const { title, content, tags, color, isPinned, isArchived } = req.body

        const allowedTags = [
            "work", "personal", "study", "ideas", "todo", "important",
            "urgent", "finance", "health", "fitness", "shopping", "travel",
            "projects", "meetings", "general"
        ]

        const allowedColors = [
            "#FFFFFF", "#F28B82", "#FBBC04", "#FFF475", "#CCFF90",
            "#A7FFEB", "#CBF0F8", "#AECBFA", "#D7AEFB", "#FDCFE8",
            "#E6C9A8", "#E8EAED", "#FFD180", "#B9F6CA", "#FF8A80"
        ]

        if (
            typeof title !== "string" || !title.trim() ||
            typeof content !== "string" || !content.trim()
        ) {
            return res.status(400).json({
                message: "Title and content are required"
            })
        }

        if (
            !Array.isArray(tags) ||
            tags.some(tag => typeof tag !== "string" || !allowedTags.includes(tag))
        ) {
            return res.status(400).json({
                message: "Tags must be an array of valid tags"
            })
        }

        if (
            typeof color !== "string" ||
            !allowedColors.includes(color.toUpperCase())
        ) {
            return res.status(400).json({
                message: "Invalid note color"
            })
        }

        if (typeof isPinned !== "boolean" || typeof isArchived !== "boolean") {
            return res.status(400).json({
                message: "isPinned and isArchived must be boolean values"
            })
        }

        const updatedNote = await noteModel.findOneAndUpdate(
            {
                _id: noteId,
                user: req.user._id
            },
            {
                title,
                content,
                tags,
                color,
                isPinned,
                isArchived
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        )

        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" })
        }

        return res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote,
        })

    }

    catch (error) {
        console.error("Error updating note:", error)

        return res.status(500).json({
            message: "Error updating note"
        })
    }

})

const deleteNote = (async (req, res) => {

    try {
        const noteId = req.params.id

        const deletedNote = await noteModel.findOneAndDelete(
            {
                _id: noteId,
                user: req.user._id
            }
        )
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" })
        }

        return res.status(200).json({ message: "Note deleted successfully" })

    }

    catch (error) {
        console.error("Error deleting note:", error)

        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid note ID" })
        }

        return res.status(500).json({ message: "Error deleting note" })
    }

})



const getNoteById = async (req, res) => {
    try {
        const note = await noteModel.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!note) {
            return res.status(404).json({ message: "Note not found" })
        }

        return res.status(200).json({
            message: "Note fetched successfully",
            note
        })
    } catch (error) {
        console.error("Error fetching note:", error)

        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid note ID" })
        }

        return res.status(500).json({ message: "Error fetching note" })
    }
}


const pinTheNote = async (req, res) => {
    try {
        const note = await noteModel.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!note) {
            return res.status(404).json({ message: "Note not found" })
        }

        note.isPinned = !note.isPinned
        await note.save()

        return res.status(200).json({
            message: note.isPinned ? "Note pinned successfully" : "Note unpinned successfully",
            note
        })
    } catch (error) {
        console.error("Error toggling note pin:", error)

        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid note ID" })
        }

        return res.status(500).json({ message: "Error updating note pin" })
    }
}


const archiveTheNote = async (req, res) => {
    try {
        const note = await noteModel.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!note) {
            return res.status(404).json({ message: "Note not found" })
        }

        note.isArchived = !note.isArchived
        await note.save()

        return res.status(200).json({
            message: note.isArchived
                ? "Note archived successfully"
                : "Note unarchived successfully",
            note
        })
    } catch (error) {
        console.error("Error toggling note archive:", error)

        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid note ID" })
        }

        return res.status(500).json({ message: "Error updating note archive" })
    }
}


const archivedNote = (async (req, res) => {

    try {

        const notes = await noteModel.find({ user: req.user._id, isArchived: true })

        return res.status(200).json({
            message: "Note fetched sucessfully",
            notes
        })

    }
    catch (error) {
        console.error("Error fetching notes:", error)
        return res.status(500).json({
            message: "Error fetching notes"
        })
    }

})



const searchNote = (async (req, res) => {

    try {
        const { searchTitle } = req.query

        if (
            typeof searchTitle !== "string" ||
            !searchTitle.trim() ||
            searchTitle.trim().length > 100
        ) {
            return res.status(400).json({
                message: "Search title is required and must be 100 characters or fewer"
            })
        }

        const escapedTitle = searchTitle.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

        const notes = await noteModel.find({
            user: req.user._id,
            title: { $regex: escapedTitle, $options: "i" }
        })

        return res.status(200).json({
            message: "Search results fetched successfully",
            notes
        })

    } catch (error) {
        console.error("Error searching notes:", error)

        return res.status(500).json({
            message: "Error searching notes"
        })
    }

})




export default { createNote, listNote, updateNote, deleteNote, getNoteById, pinTheNote, archiveTheNote, archivedNote, searchNote }