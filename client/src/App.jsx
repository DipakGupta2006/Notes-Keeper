import React from 'react'
import { Route, Routes } from 'react-router-dom'  
import Login from './pages/public/Login'
import Landing from './pages/public/Landing'
import Register from './pages/public/Register'
import Dashboard from './pages/user/Dashboard'

const App = () => {
  return (
    <div>

      <Routes>

        <Route path='/' element={<Landing />} />     
        <Route path='/login' element={<Login />} />     
        <Route path='/register' element={<Register />} />   
        <Route path="/dashboard" element={<Dashboard />}  />


      </Routes>
      
    </div>
  )
}

export default App
