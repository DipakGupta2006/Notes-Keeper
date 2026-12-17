import React from 'react'
import { Link } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

const AppNavbar = () => {
  return (
    <div>

        <Link to="/dashboard" > Dashboard</Link>
        {/* <Link to="/add" > add</Link>
        <Link to="/view" > view</Link> */}
      
    </div>
  )
}

export default AppNavbar
