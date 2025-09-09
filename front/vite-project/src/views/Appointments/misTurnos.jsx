import { useState } from "react";
import myAppointments from "../../helpers/myAppointments";
import Turno from "../../components/turno/turno";
import styles from "./misTurnos.module.css";

const MisTurnos = () => {
  const [turnos, setTurnos] = useState(myAppointments); 

  return (
    <div>
      <h3 style={{ fontFamily: 'Metal Mania', color: '#8B0000', textAlign: 'center', marginTop: '2rem' }}>
        Mis turnos
      </h3>
      <div className={styles.container}>
        {turnos.map((turno) => (
          <Turno
            key={turno.id}
            id={turno.id}
            date={turno.date}
            time={turno.time}
            userId={turno.userId}
            status={turno.status}
          />
        ))}
      </div>
    </div>
  );
};

export default MisTurnos;
