import mongoose from "mongoose";


const noteSchema = new mongoose.Schema(
    {

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        },

        title: {
            type: String,
            trim: true,
            required: true
        },

        content: {
            type: String,
            trim: true,
            required: true
        },

        tags: {
            type: [String],
            enum: [
                'work',
                'personal',
                'study',
                'ideas',
                'todo',
                'important',
                'urgent',
                'finance',
                'health',
                'fitness',
                'shopping',
                'travel',
                'projects',
                'meetings',
                'general'
            ],
            default: ['general']
        },

        color: {
            type: String,
            uppercase: true,
            enum: [
                '#FFFFFF', // Default White
                '#F28B82', // Coral Red
                '#FBBC04', // Warm Yellow
                '#FFF475', // Soft Lemon
                '#CCFF90', // Mint Green
                '#A7FFEB', // Teal
                '#CBF0F8', // Sky Blue
                '#AECBFA', // Periwinkle Blue
                '#D7AEFB', // Lavender
                '#FDCFE8', // Soft Pink
                '#E6C9A8', // Warm Sand
                '#E8EAED', // Light Gray
                '#FFD180', // Peach
                '#B9F6CA', // Pastel Green
                '#FF8A80'  // Salmon
            ],
            default: '#FFFFFF'
        },

        isPinned: {
            type: Boolean,
            default: false
        },

        isArchived: {
            type: Boolean,
            default: false
        }

    },

    { timestamps: true }
)


const noteModel = mongoose.model("note", noteSchema)


export default noteModel