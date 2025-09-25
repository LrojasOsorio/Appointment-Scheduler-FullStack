import styles from "./Footer.module.css";
import { FaYoutube, FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <a
        href="https://www.youtube.com/watch?v=QapkGK-6G90"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaYoutube />
      </a>
      <a
        href="https://www.instagram.com/p/DO_YNzWDuZp/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
      >
        <FaInstagram />
      </a>
      <a
        href="https://www.facebook.com/photo/?fbid=122242927250190604&set=a.122201844644190604"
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
