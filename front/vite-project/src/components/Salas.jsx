import styles from "./Salas.module.css"
import room1 from "../assets/sala.1.avif"
import room2 from "../assets/sala.2.jpg"
import room3 from "../assets/sala.3.jpg"

const Rooms = () => {
 return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src={room1} alt="Sala Ozz" className={styles.image} />
        <div className={styles.overlay}>Sala Ozz</div>
      </div>

      <div className={styles.card}>
        <img src={room2} alt="Sala Sabbath" className={styles.image} />
        <div className={styles.overlay}>Sala Sabbath</div>
      </div>

      <div className={styles.card}>
        <img src={room3} alt="Sala Trooper" className={styles.image} />
        <div className={styles.overlay}>Sala Trooper</div>
      </div>
    </div>
  );
};

export default Rooms;