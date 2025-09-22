import { useState } from "react";
import { validateLogin } from "../../helpers/validate";
import styles from "./Login.module.css"
import axios from "axios"
import { useNavigate } from "react-router-dom";


const Login = () => {
    const navigate = useNavigate();
    const [login, setLogin] = useState({
        username: "",
        password: ""
    })
    const [errores, setErrores] = useState({
        username: "Nombre de usuario requerido",
        password: "Contraseña requerida"
    })

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        const newLogin = {
            ...login,
            [name]: value
        };
        setLogin(newLogin);

        const validacionErrores = validateLogin(newLogin)
        setErrores(validacionErrores)
    };

    const handleOnSubmit = async (event) => {
        event.preventDefault();

        navigate("/home");

        const validacionErrores = validateLogin(login);
        if (Object.keys(validacionErrores).length > 0) {
            setErrores(validacionErrores);
            alert("Corrige los errores antes de continuar");
            return;
        }

        try {
            const response = await axios.post("http://localhost:3000/users/login", login);
            alert("✅ Login exitoso: " + response.data.message);
            setLogin({
                username: "",
                password: ""

            });
        } catch (error) {
            alert("❌ Error en el registro: " + (error.response?.data?.message || error.message));
        }
    };

    return (
        <section id='login'>
        <form className={styles.formContainer} onSubmit={handleOnSubmit}>
            <h2>LOGIN</h2>

            <div className={styles.formGroup}>
                <label>Username</label>
                <input
                    type="text"
                    value={login.username}
                    name="username"
                    placeholder="lalo123"
                    onChange={handleInputChange}
                />
                {errores.username && <p style={{ color: "#8B0000" }}>{errores.username}</p>}
            </div>

            <div className={styles.formGroup}>
                <label>Password</label>
                <input
                    type="password"
                    value={login.password}
                    name="password"
                    placeholder="******"
                    onChange={handleInputChange}
                />
                {errores.password && <p style={{ color: "#8B0000" }}>{errores.password}</p>}
            </div>

            <button type="submit" className={styles.submitBtn}>Login</button>
        </form>
        </section>
    );

}

export default Login; 