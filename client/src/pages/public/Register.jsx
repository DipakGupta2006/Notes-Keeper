import { useState } from "react"
import { useNavigate } from "react-router-dom"
import PublicNavbar from "../../components/PublicNavbar"
import api from "../../api/axiosInstance"

const Register = () => {
    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [message, setMessage] = useState({ type: "", text: "" })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setMessage({ type: "", text: "" })
        setIsSubmitting(true)

        try {
            const response = await api.post("/auth/register", {
                username,
                email,
                password,
                confirmPassword
            })

            const createdUsername = response.data.user?.username || username

            setMessage({
                type: "success",
                text: `${response.data.message}, ${createdUsername}! Redirecting to login...`
            })

            setTimeout(() => navigate("/login"), 2000)
        } catch (error) {
            setMessage({
                type: "error",
                text: error.response?.data?.message || "Registration failed. Please try again."
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="register-page">
            <PublicNavbar />

            <main className="register-main">
                <section className="register-card">
                    <h1>Create your account</h1>
                    <p className="register-intro">Sign up to start organizing your notes.</p>

                    {message.text && (
                        <p className={`register-message ${message.type}`} role="status">
                            {message.text}
                        </p>
                    )}

                    <form className="register-form" onSubmit={handleSubmit}>
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            autoComplete="username"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            required
                        />

                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />

                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />

                        <label htmlFor="confirmPassword">Confirm password</label>
                        <input
                            id="confirmPassword"
                            type="password"
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            required
                        />

                        <button
                            type="submit"
                            disabled={isSubmitting || message.type === "success"}
                        >
                            {isSubmitting ? "Creating account..." : "Create account"}
                        </button>
                    </form>
                </section>
            </main>
        </div>
    )
}

export default Register