import './App.css'
import Home from './views/Home'
import MisTurnos from './views/Appointments/misTurnos'
import NavBar from './components/NavBar'

function App() {
  return (
    <>      
      <NavBar />
      <section id="home">
        <Home />
      </section>
      <section id="turnos">
        <MisTurnos />
      </section>
    </>
  )
}

export default App
