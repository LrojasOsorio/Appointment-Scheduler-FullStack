import { useState, useContext } from "react";
import axios from "axios";
import styles from "./Agenda.module.css";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/Context";

const roomOptions = ["SALA OZZ", "SALA SABBATH", "SALA TROOPER"];

const TurnoAgenda = () => {
  const navigate = useNavigate();
  const { user, addAppointment } = useContext(UserContext);

  const [agenda, setAgenda] = useState({ date: "", time: "", room: "" });
  const [error, setError] = useState({ 
    date: "Fecha requerida", 
    time: "Hora requerida", 
    room: "Sala requerida" 
  });

  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAgenda({ ...agenda, [name]: value });

    setError({
      ...error,
      [name]: value
        ? ""
        : name === "date"
        ? "Fecha requerida"
        : name === "time"
        ? "Hora requerida"
        : "Sala requerida",
    });
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Debes iniciar sesión para agendar un turno.");
      navigate("/home");
      return;
    }

    
    if (!agenda.date || !agenda.time || !agenda.room || error.date || error.time || error.room) {
      alert("Por favor completa todos los campos");
      return;
    }

    const turno = {
      date: agenda.date,
      time: agenda.time,
      userId: user.id,
    };

    try {
      const res = await axios.post("http://localhost:3000/appointments/schedule", turno);

     
      addAppointment({
        id: res.data.data.id,
        date: res.data.data.date,
        time: res.data.data.time,
        status: res.data.data.status,
        userId: res.data.data.user.id,
        user: { name: res.data.data.user.name },
        room: agenda.room,
      });

      
      setAgenda({ date: "", time: "", room: "" });
    } catch (err) {
      console.error("Error creando turno", err);
      alert("El horario permitido es de lunes a viernes de 10:00 am a 08:00 pm.");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleOnSubmit}>
      <h2 className={styles.title}>Agendar Turno</h2>

      <label className={styles.label}>Fecha</label>
      <input
        type="date"
        name="date"
        value={agenda.date}
        onChange={handleChange}
        className={styles.input}
      />
      {error.date && <span className={styles.error}>{error.date}</span>}

      <label className={styles.label}>Hora</label>
      <input
        type="time"
        name="time"
        value={agenda.time}
        onChange={handleChange}
        className={styles.input}
      />
      {error.time && <span className={styles.error}>{error.time}</span>}

      <label className={styles.label}>Sala</label>
      <select
        name="room"
        value={agenda.room}
        onChange={handleChange}
        className={styles.input}
      >
        <option value="">Selecciona una sala</option>
        {roomOptions.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
      {error.room && <span className={styles.error}>{error.room}</span>}

      <button type="submit" className={styles.button}>
        Guardar Turno
      </button>
    </form>
  );
};

export default TurnoAgenda;


