import { useEffect, useState } from "react"
import { Link, Navigate } from "react-router-dom"
import AppNavbar from "../../components/AppNavbar"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"

const Profile = () => {
    const { user, accessToken, loading: authLoading } = useAuth()
    const [profile, setProfile] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")

    useEffect(() => {
        if (authLoading || !accessToken) return

        const fetchProfile = async () => {
            setIsLoading(true)
            setErrorMessage("")

            try {
                const response = await api.get("/auth/me", {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                })

                setProfile(response.data)
            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message || "Profile load nahi ho paya."
                )
            } finally {
                setIsLoading(false)
            }
        }

        fetchProfile()
    }, [accessToken, authLoading])

    if (authLoading) {
        return <p>Loading account...</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    const profileUser = profile?.user || user

    return (
        <div>
            <AppNavbar />

            <main>
                <header>
                    <h1>Your profile</h1>
                    <Link to="/list">View your notes</Link>
                </header>

                {isLoading && <p>Profile load ho raha hai...</p>}
                {errorMessage && <p role="alert">{errorMessage}</p>}

                {!isLoading && (
                    <section aria-label="Profile information">
                        <h2>{profileUser.username}</h2>
                        <p>Email: {profileUser.email}</p>

                        {profileUser.createdAt && (
                            <p>
                                Member since:{" "}
                                {new Date(profileUser.createdAt).toLocaleDateString()}
                            </p>
                        )}

                        {profile?.stats && (
                            <p>Total notes created: {profile.stats.totalNotes}</p>
                        )}
                    </section>
                )}
            </main>
        </div>
    )
}

export default Profile
