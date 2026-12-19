import React from 'react'
import { Route, Routes } from 'react-router-dom'  
import Login from './pages/public/Login'
import Landing from './pages/public/Landing'
import Register from './pages/public/Register'
import Dashboard from './pages/user/Dashboard'
import Create from './pages/user/Create'
import List from './pages/user/List'
import Archive from './pages/user/Archive'
import Profile from './pages/user/Profile'
import Edit from './pages/user/Edit'
import Detail from './pages/user/Detail'

const App = () => {
  return (
    <div>

      <Routes>

        <Route path='/' element={<Landing />} />     
        <Route path='/login' element={<Login />} />     
        <Route path='/register' element={<Register />} />   
        <Route path="/dashboard" element={<Dashboard />}  />
        <Route path="/create" element={<Create />}  />
        <Route path="/list" element={<List />}  />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/edit/:id" element={<Edit />}  />
        <Route path="/archive" element={<Archive />}  />
        <Route path="/profile" element={<Profile />}  />
        


      </Routes>
      
    </div>
  )
}

export default App
