import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import PublicNavbar from "../../components/PublicNavbar"
import api from "../../api/axiosInstance"
import { useAuth } from "../../context/AuthContext"

const Login = () => {
    const navigate = useNavigate()
    const { setUser, setAccessToken } = useAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setErrorMessage("")
        setIsSubmitting(true)

        try {
            const response = await api.post("/auth/login", {
                email,
                password
            })

            setAccessToken(response.data.accessToken)
            setUser(response.data.user)
            navigate("/dashboard")
        } catch (error) {
            setErrorMessage(
                error.response?.data?.message || "Login failed. Please try again."
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div>
            <PublicNavbar />

            <main>
                <h1>Login</h1>

                {errorMessage && <p role="alert">{errorMessage}</p>}

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p>
                    Don&apos;t have an account? <Link to="/register">Register</Link>
                </p>
            </main>
        </div>
    )
}

export default Login