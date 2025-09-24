import { useContext, useEffect } from "react";
import axios from "axios";
import { UserContext } from "../../context/Context";
import Turno from "../../components/turno/turno";
import styles from "./misTurnos.module.css";
import TurnoAgenda from "../../components/Agenda/Agenda";

const MisTurnos = () => {
  const { user, appointments, fetchAppointments, setAppointments } = useContext(UserContext);

 
  useEffect(() => {
    if (user) fetchAppointments();
  }, [user]);

  const handleCancel = async (id) => {
    try {
      await axios.put("http://localhost:3000/appointments/cancel", { id });

      const updated = appointments.map((turno) =>
        turno.id === id ? { ...turno, status: "cancelled" } : turno
      );
      setAppointments(updated);
      localStorage.setItem("appointments", JSON.stringify(updated));
    } catch (err) {
      console.error("Error al cancelar turno:", err);
    }
  };

  return (
    <div>
      <h3
        style={{
          fontFamily: "Metal Mania",
          color: "#8B0000",
          textAlign: "center",
          marginTop: "8rem",
          fontSize: "4rem",   
          textShadow: "0 0 10px #3d0000",
        }}
      >
        Mis turnos
      </h3>

      <TurnoAgenda />

      <div className={styles.container}>
        {appointments.length > 0 ? (
          appointments
            .filter((turno) => String(turno.userId) === String(user.id))
            .map((turno) => (
              <Turno
                key={turno.id}
                id={turno.id}
                date={turno.date}
                time={turno.time}
                userId={turno.user?.name || user.name}
                status={turno.status}
                room={turno.room} 
                onCancel={handleCancel}
              />
            ))
        ) : (
          <p
            style={{
              textAlign: "center",
              marginTop: "2rem",
              color: "#8B0000",
              fontFamily: "Metal Mania",
              fontSize: "2.1rem",
              textShadow: "0 0 5px #3d0000",
            }}
          >
            No tienes turnos agendados
          </p>
        )}
      </div>
    </div>
  );
};

export default MisTurnos;
