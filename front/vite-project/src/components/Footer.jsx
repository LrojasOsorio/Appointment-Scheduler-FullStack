import styles from "./Footer.module.css";
import { FaYoutube, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaYoutube />
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaInstagram />
      </a>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaFacebook />
      </a>
    </footer>
  );
};

export default Footer;
