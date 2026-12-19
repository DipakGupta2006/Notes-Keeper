import { useEffect, useState } from "react"
import { Link, Navigate } from "react-router-dom"
import AppNavbar from "../../components/AppNavbar"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"

const Archive = () => {
    const { user, accessToken, loading: authLoading } = useAuth()

    const [notes, setNotes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")
    const [actionError, setActionError] = useState("")
    const [updatingNoteIds, setUpdatingNoteIds] = useState(() => new Set())
    const [searchTitle, setSearchTitle] = useState("")
    const [selectedTag, setSelectedTag] = useState("")
    const [sortBy, setSortBy] = useState("newest")

    useEffect(() => {
        if (authLoading) return

        if (!accessToken) {
            setIsLoading(false)
            return
        }

        const fetchArchivedNotes = async () => {
            setIsLoading(true)
            setErrorMessage("")

            try {
                const response = await api.get("/note/archived", {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                })

                setNotes(response.data.notes)
            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message ||
                    "Archived notes load nahi ho paye."
                )
            } finally {
                setIsLoading(false)
            }
        }

        fetchArchivedNotes()
    }, [accessToken, authLoading])

    const fetchNotesByQuery = async (path, params) => {
        setIsLoading(true)
        setErrorMessage("")

        try {
            const response = await api.get(path, {
                params,
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })

            setNotes(response.data.notes)
        } catch (error) {
            setErrorMessage(
                error.response?.data?.message || "Archived notes load nahi ho paye."
            )
        } finally {
            setIsLoading(false)
        }
    }

    const handleSearch = (event) => {
        event.preventDefault()
        fetchNotesByQuery("/note/archived/search", {
            searchTitle: searchTitle.trim()
        })
    }

    const handleTagFilter = () => {
        if (!selectedTag) {
            fetchNotesByQuery("/note/archived")
            return
        }

        fetchNotesByQuery("/note/archived/tag", { tag: selectedTag })
    }

    const handleSort = () => {
        fetchNotesByQuery("/note/archived/sort", { sortBy })
    }

    const resetFilters = () => {
        setSearchTitle("")
        setSelectedTag("")
        setSortBy("newest")
        fetchNotesByQuery("/note/archived")
    }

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

    const unarchiveNote = async (noteId) => {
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
                error.response?.data?.message || "Note unarchive nahi ho paya."
            )
        } finally {
            markNoteUpdating(noteId, false)
        }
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

    const deleteNote = async (note) => {
        if (!window.confirm(`Delete "${note.title}" permanently?`)) {
            return
        }

        setActionError("")
        markNoteUpdating(note._id, true)

        try {
            await api.delete(`/note/delete/${note._id}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })

            setNotes((currentNotes) =>
                currentNotes.filter((currentNote) => currentNote._id !== note._id)
            )
        } catch (error) {
            setActionError(
                error.response?.data?.message || "Note delete nahi ho paya."
            )
        } finally {
            markNoteUpdating(note._id, false)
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
                    <h1>Archived notes</h1>
                    <Link to="/list">Back to notes</Link>
                </header>

                <section aria-label="Search and filter archived notes">
                    <form onSubmit={handleSearch}>
                        <label htmlFor="archived-note-search">Search by title</label>
                        <input
                            id="archived-note-search"
                            type="search"
                            value={searchTitle}
                            onChange={(event) => setSearchTitle(event.target.value)}
                            maxLength={100}
                            required
                        />
                        <button type="submit">Search</button>
                    </form>

                    <div>
                        <label htmlFor="archived-tag-filter">Filter by tag</label>
                        <select
                            id="archived-tag-filter"
                            value={selectedTag}
                            onChange={(event) => setSelectedTag(event.target.value)}
                        >
                            <option value="">All tags</option>
                            <option value="work">Work</option>
                            <option value="personal">Personal</option>
                            <option value="study">Study</option>
                            <option value="ideas">Ideas</option>
                            <option value="todo">Todo</option>
                            <option value="important">Important</option>
                            <option value="urgent">Urgent</option>
                            <option value="finance">Finance</option>
                            <option value="health">Health</option>
                            <option value="fitness">Fitness</option>
                            <option value="shopping">Shopping</option>
                            <option value="travel">Travel</option>
                            <option value="projects">Projects</option>
                            <option value="meetings">Meetings</option>
                            <option value="general">General</option>
                        </select>
                        <button type="button" onClick={handleTagFilter}>
                            Apply tag
                        </button>
                    </div>

                    <div>
                        <label htmlFor="archived-note-sort">Sort archived notes</label>
                        <select
                            id="archived-note-sort"
                            value={sortBy}
                            onChange={(event) => setSortBy(event.target.value)}
                        >
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                            <option value="recentlyUpdated">Recently updated</option>
                            <option value="titleAZ">Title A–Z</option>
                            <option value="pinnedFirst">Pinned first</option>
                        </select>
                        <button type="button" onClick={handleSort}>
                            Apply sort
                        </button>
                    </div>

                    <button type="button" onClick={resetFilters}>
                        Reset filters
                    </button>
                </section>

                {isLoading && <p>Archived notes load ho rahe hain...</p>}

                {errorMessage && <p role="alert">{errorMessage}</p>}
                {actionError && <p role="alert">{actionError}</p>}

                {!isLoading && !errorMessage && notes.length === 0 && (
                    <p>Abhi koi archived note nahi hai.</p>
                )}

                {!isLoading && notes.length > 0 && (
                    <section aria-label="Archived notes list">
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

                                <small>
                                    Updated:{" "}
                                    {new Date(note.updatedAt).toLocaleDateString()}
                                </small>
                                <Link to={`/detail/${note._id}`}>View details</Link>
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
                                    onClick={() => unarchiveNote(note._id)}
                                    disabled={updatingNoteIds.has(note._id)}
                                >
                                    Unarchive
                                </button>
                                <button
                                    type="button"
                                    onClick={() => deleteNote(note)}
                                    disabled={updatingNoteIds.has(note._id)}
                                >
                                    Delete
                                </button>
                            </article>
                        ))}
                    </section>
                )}
            </main>
        </div>
    )
}

export default Archive