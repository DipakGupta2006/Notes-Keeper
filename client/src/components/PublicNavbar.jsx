import React from 'react'
import { Link } from 'react-router-dom'

const PublicNavbar = () => {
  return (
    <div>

        Notes Keeper
<br /><br />
        <Link to="/">Notes Keeper</Link>

<br /><br />
        <Link to="/login">Login</Link>
        
<br /><br />
        <Link to="/register">Register</Link>

<br /><br />
      
    </div>
  )
}

export default PublicNavbar
