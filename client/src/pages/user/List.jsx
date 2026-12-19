import { useEffect, useState } from "react"
import { Link, Navigate } from "react-router-dom"
import AppNavbar from "../../components/AppNavbar"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"

const List = () => {
    const { user, accessToken, loading: authLoading } = useAuth()

    const [notes, setNotes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")
    const [actionError, setActionError] = useState("")
    const [updatingNoteIds, setUpdatingNoteIds] = useState(() => new Set())

    useEffect(() => {
        if (authLoading) return

        if (!accessToken) {
            setIsLoading(false)
            return
        }

        const fetchNotes = async () => {
            setIsLoading(true)
            setErrorMessage("")

            try {
                const response = await api.get("/note/list", {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                })

                setNotes(response.data.notes)
            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message || "Notes load nahi ho paye."
                )
            } finally {
                setIsLoading(false)
            }
        }

        fetchNotes()
    }, [accessToken, authLoading])

    const markNoteUpdating = (noteId, isUpdating) => {
        setUpdatingNoteIds((currentIds) => {
            const nextIds = new Set(currentIds)

            if (isUpdating) {
                nextIds.add(noteId)
            } else {
                nextIds.delete(noteId)
            }

            return nextIds
        })
    }

    const togglePin = async (note) => {
        setActionError("")
        markNoteUpdating(note._id, true)

        try {
            const response = await api.patch(
                `/note/pin/${note._id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )

            setNotes((currentNotes) =>
                currentNotes.map((currentNote) =>
                    currentNote._id === note._id ? response.data.note : currentNote
                )
            )
        } catch (error) {
            setActionError(
                error.response?.data?.message || "Pin status update nahi ho paya."
            )
        } finally {
            markNoteUpdating(note._id, false)
        }
    }

    const archiveNote = async (noteId) => {
        setActionError("")
        markNoteUpdating(noteId, true)

        try {
            await api.patch(
                `/note/archive/${noteId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )

            setNotes((currentNotes) =>
                currentNotes.filter((note) => note._id !== noteId)
            )
        } catch (error) {
            setActionError(
                error.response?.data?.message || "Note archive nahi ho paya."
            )
        } finally {
            markNoteUpdating(noteId, false)
        }
    }

    if (authLoading) {
        return <p>Loading account...</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return (
        <div>
            <AppNavbar />

            <main>
                <header>
                    <h1>Your notes</h1>
                    <Link to="/create">Create note</Link>
                </header>

                {isLoading && <p>Notes load ho rahe hain...</p>}

                {errorMessage && <p role="alert">{errorMessage}</p>}
                {actionError && <p role="alert">{actionError}</p>}

                {!isLoading && !errorMessage && notes.length === 0 && (
                    <p>Abhi koi note nahi hai. Apna pehla note create karo.</p>
                )}

                {!isLoading && notes.length > 0 && (
                    <section aria-label="Notes list">
                        {notes.map((note) => (
                            <article
                                key={note._id}
                                style={{ backgroundColor: note.color || "#FFFFFF" }}
                            >
                                <h2>{note.title}</h2>
                                <p>{note.content}</p>

                                {note.tags?.length > 0 && (
                                    <p>Tags: {note.tags.join(", ")}</p>
                                )}

                                <p>
                                    {note.isPinned ? "Pinned" : ""}
                                    {note.isPinned && note.updatedAt ? " · " : ""}
                                    Updated:{" "}
                                    {new Date(note.updatedAt).toLocaleDateString()}
                                </p>
                                <Link to={`/edit/${note._id}`}>Edit</Link>
                                <button
                                    type="button"
                                    onClick={() => togglePin(note)}
                                    disabled={updatingNoteIds.has(note._id)}
                                >
                                    {note.isPinned ? "Unpin" : "Pin"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => archiveNote(note._id)}
                                    disabled={updatingNoteIds.has(note._id)}
                                >
                                    Archive
                                </button>
                            </article>
                        ))}
                    </section>
                )}
            </main>
        </div>
    )
}

export default List