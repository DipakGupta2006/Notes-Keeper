import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import LoadingScreen from './components/LoadingScreen'
import RouteProgressBar from './components/RouteProgressBar'

const Landing = lazy(() => import('./pages/public/Landing'))
const Login = lazy(() => import('./pages/public/Login'))
const Register = lazy(() => import('./pages/public/Register'))
const Dashboard = lazy(() => import('./pages/user/Dashboard'))
const Create = lazy(() => import('./pages/user/Create'))
const List = lazy(() => import('./pages/user/List'))
const Detail = lazy(() => import('./pages/user/Detail'))
const Edit = lazy(() => import('./pages/user/Edit'))
const Archive = lazy(() => import('./pages/user/Archive'))
const Profile = lazy(() => import('./pages/user/Profile'))

const App = () => {
  const location = useLocation()

  return (
    <div>
      <RouteProgressBar />

      <Suspense fallback={<LoadingScreen message="Loading page..." />}>
        <div key={location.pathname} className="page-enter">
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create" element={<Create />} />
            <Route path="/list" element={<List />} />
            <Route path="/detail/:id" element={<Detail />} />
            <Route path="/edit/:id" element={<Edit />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </Suspense>
    </div>
  )
}

export default App
