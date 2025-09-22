import { useEffect, useState } from "react";
import myAppointments from "../../helpers/myAppointments";
import Turno from "../../components/turno/turno";
import styles from "./misTurnos.module.css";
import axios from "axios";

const MisTurnos = () => {
  const [turnos, setTurnos] = useState([]); 

useEffect(() => {
  axios.get("http://localhost:3000/appointments")
    .then(res => {
      console.log("Respuesta backend:", res.data);
      setTurnos(res.data.data); 
    })
    .catch(err => {
      console.error("Error cargando turnos:", err);
    });
}, []);


  const handleCancel = async (id) => {
  try {
    await axios.post("http://localhost:3000/appointments/cancel", { id });

    const updated = turnos.map(turno =>
      turno.id === id ? { ...turno, status: "Cancelled" } : turno
    );
    setTurnos(updated);
  } catch (err) {
    console.error("Error al cancelar turno:", err);
  }
};


  return (
 
    <div>
      <h3 style={{ fontFamily: 'Metal Mania', color: '#8B0000', textAlign: 'center', marginTop: '8rem', fontSize: '4rem',  textShadow: '0 0 10px #3d0000'}}>
        Mis turnos
      </h3>
      <div className={styles.container}>
        {turnos.map((turno) => (
          <Turno
            key={turno.id}
            id={turno.id}
            date={turno.date}
            time={turno.time}
            userId={turno.user?.name}
            status={turno.status}
            onCancel={handleCancel}
          />
        ))}
      </div>
    </div>

  );
};

export default MisTurnos;

