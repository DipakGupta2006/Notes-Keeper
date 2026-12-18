import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import api from "../api/axiosInstance"

const AppNavbar = () => {

    const navigate = useNavigate()
    const { setUser, setAccessToken } = useAuth()

    const handleLogout = async () => {
        try {
            await api.post("/auth/logout")
        } catch (error) {
            console.error(
                error.response?.data || error.message
            )
        } finally {
            setUser(null)
            setAccessToken("")
            navigate("/login", { replace: true })
        }
    }


  return (
    <div>

        <Link to="/dashboard" > Dashboard</Link>
        <Link to="/create" > Create</Link>
        <Link to="/list" > View</Link>
        <Link to="/archive" > Archive</Link>
        <Link to="/profile" > Profile</Link>

         <button type="button" onClick={handleLogout}>
                Logout
            </button>
      
    </div>
  )
}

export default AppNavbar
