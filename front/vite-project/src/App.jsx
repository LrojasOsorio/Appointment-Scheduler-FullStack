import './App.css'
import Home from './views/Home'
import MisTurnos from './views/Appointments/misTurnos'
import NavBar from './components/NavBar'
import Register from './views/Register/Register'
import Login from './views/Login/Login'
import { Route, Routes, Navigate } from 'react-router-dom'

function App() {
  return (
    <>      
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        
        <Route path="/home" element={<Home />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/turnos" element={<MisTurnos />} />
      </Routes>
    </>
  )
}

export default App
