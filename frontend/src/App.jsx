import {React , useEffect} from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import SignUp from './components/Signup.jsx';
import { ToastContainer, toast } from 'react-toastify';
import Login from './components/Login.jsx'
import Settings from './components/Settings.jsx'
import Profile from './components/Profile.jsx'
import { Routes , Route, Navigate } from 'react-router-dom'
import { Loader } from 'lucide-react'
import { useAuthStore } from './store/useAuthStore.js'

const App = () => {

  const {authUser , checkAuth, isCheckingAuth} = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  if (isCheckingAuth && !authUser) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <Loader />
      </div>
    )
  }

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={authUser ? <Home /> : <Navigate to="/login" />} />
        <Route path="/signup" element={!authUser ? <SignUp/> : <Navigate to='/' />} />
        <Route path="/login" element={!authUser ? <Login /> : <Navigate to='/' />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={authUser ? <Profile /> : <Navigate to="/login" />} />
      </Routes>
      <ToastContainer />
    </div>


  )
}

export default App
