import React, { useContext } from "react";   
import styles from "./NavBar.module.css"; 
import { Link, useNavigate } from "react-router-dom";  
import { UserContext } from "../context/Context";

const NavBar = () => {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
  logout();            
  navigate("/login"); 
};

  return (
    <div className={styles.container}>
  <div className={styles.centerContent}>
    <h1 className={styles.title}>LOS BORBOTONES STUDIO</h1>

    <nav>
      <ul className={styles.links}>
        <li><Link to="home">HOME</Link></li>
        {!user && <li><Link to="registro">REGISTRO</Link></li>}
        {!user && <li><Link to="login">LOGIN</Link></li>}
        {user && <li><Link to="turnos">TURNOS</Link></li>}
      </ul>
    </nav>
  </div>

  {user && (
    <button className={styles.logoutBtn} onClick={handleLogout}>
      Logout
    </button>
  )}
</div>
  );
};

export default NavBar;
