import React from "react";
import styles from "./NavBar.module.css"; // <- debe coincidir EXACTO

const NavBar = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>LOS BORBOTONES STUDIO</h1>
      <nav>
        <ul className={styles.links}>
          <li><a href="#home">HOME</a></li>
          <li><a href="#registro">REGISTRO</a></li>
          <li><a href="#login">LOGIN</a></li>
          <li><a href="#turnos">TURNOS</a></li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
