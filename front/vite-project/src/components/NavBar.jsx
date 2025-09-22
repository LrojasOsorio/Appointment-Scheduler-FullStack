import React from "react";
import styles from "./NavBar.module.css"; 
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>LOS BORBOTONES STUDIO</h1>
      <nav>
        <ul className={styles.links}>
          <li><Link to="home">HOME</Link></li>
          <li><Link to="registro">REGISTRO</Link></li>
          <li><Link to="login">LOGIN</Link></li>
          <li><Link to="turnos">TURNOS</Link></li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
