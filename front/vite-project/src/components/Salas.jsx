import { useState } from "react";
import styles from "./Salas.module.css";
import room1 from "../assets/sala.1.avif";
import room2 from "../assets/sala.2.jpg";
import room3 from "../assets/sala.3.jpg";

const roomData = [
  {
    id: 1,
    name: "SALA OZZ",
    image: room1,
    info: [
      "Tratamiento acustico: Completo",
      "Sofá para acompañantes.",
      "Tres micrófonos.",
      "Precio: 20.000 COP (La Hora)"
    ]
  },
  {
    id: 2,
    name: "SALA SABBATH",
    image: room2,
    info: [
      "Tratamiento acustico: Medio alto",
      "Dos micrófonos.",
      "Silla para acompañantes.",
      "Precio: 10.000 COP (La Hora)"
    ]
  },
  {
    id: 3,
    name: "SALA TROOPER",
    image: room3,
    info: [
      "Tratamiento acustico: Medio",
      "Un micrófono.",
      "Una organeta.",
      "Precio: 8.000 COP (La Hora)"
    ]
  }
];

const Rooms = () => {
  const [activeRoom, setActiveRoom] = useState(null);

  const openModal = (room) => setActiveRoom(room);
  const closeModal = () => setActiveRoom(null);

  return (
    <div className={styles.container}>
      {roomData.map((room) => (
        <div key={room.id} className={styles.card} onClick={() => openModal(room)}>
          <img src={room.image} alt={room.name} className={styles.image} />
          <div className={styles.overlay}>{room.name}</div>
        </div>

      ))}

      {activeRoom && (
        <div className={styles.modalBackdrop} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2>{activeRoom.name}</h2>
            <ul>
              {activeRoom.info.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            <button className={styles.closeButton} onClick={closeModal}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rooms;
