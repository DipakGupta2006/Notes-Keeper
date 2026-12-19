import { useEffect, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import AppNavbar from "../../components/AppNavbar"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"

const Detail = () => {
    const { id } = useParams()
    const { user, accessToken, loading: authLoading } = useAuth()

    const [note, setNote] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")

    useEffect(() => {
        if (authLoading || !accessToken) return

        const fetchNote = async () => {
            setIsLoading(true)
            setErrorMessage("")

            try {
                const response = await api.get(`/note/list/${id}`, {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                })

                setNote(response.data.note)
            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message || "Note load nahi ho paya."
                )
            } finally {
                setIsLoading(false)
            }
        }

        fetchNote()
    }, [id, accessToken, authLoading])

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
                    <h1>Note details</h1>
                    <Link to={note?.isArchived ? "/archive" : "/list"}>
                        Back to notes
                    </Link>
                </header>

                {isLoading && <p>Note load ho raha hai...</p>}
                {errorMessage && <p role="alert">{errorMessage}</p>}

                {!isLoading && note && (
                    <article style={{ backgroundColor: note.color || "#FFFFFF" }}>
                        <h2>{note.title}</h2>
                        <p>{note.content}</p>

                        {note.tags?.length > 0 && (
                            <p>Tags: {note.tags.join(", ")}</p>
                        )}

                        <p>{note.isPinned ? "Pinned" : "Not pinned"}</p>
                        <p>{note.isArchived ? "Archived" : "Active"}</p>
                        <p>
                            Created: {new Date(note.createdAt).toLocaleString()}
                        </p>
                        <p>
                            Updated: {new Date(note.updatedAt).toLocaleString()}
                        </p>

                        <Link to={`/edit/${note._id}`}>Edit note</Link>
                    </article>
                )}
            </main>
        </div>
    )
}

export default Detail
