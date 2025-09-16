import './App.css'
import Home from './views/Home'
import MisTurnos from './views/Appointments/misTurnos'
import NavBar from './components/NavBar'
import Register from './views/Register/Register'
import Login from './views/Login/Login'

function App() {
  return (
    <>      
      <NavBar />
      <section id="home">
        <Home />
      </section>
      <section id='registro'>
        <Register/>
      </section>
      <section id='login'>
        <Login/>
      </section>
      <section id="turnos">
        <MisTurnos />
      </section>
    </>
  )
}

export default App
