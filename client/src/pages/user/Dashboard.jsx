import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import api from "../../api/axiosInstance"
import AppNavbar from "../../components/AppNavbar"

const Dashboard = () => {
    const { user, accessToken, loading: authLoading } = useAuth()

    const [dashboardData, setDashboardData] = useState(null)
    const [dataLoading, setDataLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")

    useEffect(() => {
        if (authLoading) return

        if (!accessToken) {
            setDataLoading(false)
            return
        }

        const fetchDashboard = async () => {
            setDataLoading(true)
            setErrorMessage("")

            try {
                const response = await api.get("/note", {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                })

                setDashboardData(response.data.dashboard)
            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message ||
                    "Dashboard data load nahi ho paya. Dobara try karein."
                )
            } finally {
                setDataLoading(false)
            }
        }

        fetchDashboard()
    }, [accessToken, authLoading])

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
                    <h1>Welcome, {user.username}</h1>
                    <p>{user.email}</p>
                </header>

                {dataLoading && <p>Loading your notes...</p>}

                {errorMessage && (
                    <p role="alert">{errorMessage}</p>
                )}

                {!dataLoading && dashboardData && (
                    <>
                        <section aria-label="Note statistics">
                            <article>
                                <h2>Active notes</h2>
                                <p>{dashboardData.activeNotesCount}</p>
                            </article>

                            <article>
                                <h2>Pinned notes</h2>
                                <p>{dashboardData.pinnedNotesCount}</p>
                            </article>

                            <article>
                                <h2>Archived notes</h2>
                                <p>{dashboardData.archivedNotesCount}</p>
                            </article>
                        </section>

                        <section aria-label="Recent notes">
                            <h2>Recent notes</h2>

                            {dashboardData.recentNotes?.length > 0 ? (
                                <div>
                                    {dashboardData.recentNotes.map((note) => (
                                        <article key={note._id}>
                                            <h3>{note.title}</h3>
                                            <p>{note.content}</p>

                                            {note.tags?.length > 0 && (
                                                <p>Tags: {note.tags.join(", ")}</p>
                                            )}

                                            <small>
                                                Updated:{" "}
                                                {new Date(note.updatedAt).toLocaleDateString()}
                                            </small>
                                        </article>
                                    ))}
                                </div>
                            ) : (
                                <p>No notes yet. Create your first note!</p>
                            )}
                        </section>
                    </>
                )}
            </main>
        </div>
    )
}

export default Dashboard