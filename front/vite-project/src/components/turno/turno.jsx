import styles from "./turno.module.css";

const Turno = ({ id, date, time, userId, status, room, onCancel }) => {
  return (
    <div className={styles.card}>
      <h4 className={styles.title}>Turno #{id}</h4>
      <p className={styles.info}><strong>Fecha:</strong> {date}</p>
      <p className={styles.info}><strong>Hora:</strong> {time}</p>
      <p className={styles.info}><strong>Usuario:</strong> {userId}</p>
      <p className={styles.info}><strong>Estado:</strong> {status}</p>
      <p className={styles.info}><strong>Sala:</strong> {room}</p>

      {status === "active" && (
        <button
          className={styles.cancelButton}
          onClick={() => onCancel(id)}
        >
          Cancelar turno
        </button>
      )}
    </div>
  );
};


export default Turno;

