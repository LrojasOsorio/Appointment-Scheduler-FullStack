import axios from "axios";
import { useState } from "react";
import { validateRegister } from "../../helpers/validate";
import styles from "./Register.module.css"


const Register = () => {
    const [registro, setRegistro] = useState({
        name: "",
        email: "",
        birthdate: "",
        nDni: "",
        username: "",
        password: ""
    });
    const [errors, setErrors] = useState({
        name: "Nombre requerido",
        email: "Email requerido",
        birthdate: "Fecha de nacimiento requerida",
        nDni: "Documento de identidad requerido",
        userName: "Nombre de usuario requerido",
        password: "Contraseña requerida"
    })
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        const newRegistro = {
            ...registro,
            [name]: value
        };
        setRegistro(newRegistro);

        const validationErrors = validateRegister(newRegistro);
        setErrors(validationErrors);
    };

    const handleOnSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validateRegister(registro);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            alert("Corrige los errores antes de continuar");
            return;
        }

        try {
            const response = await axios.post("http://localhost:3000/users/register", registro);
            alert("✅ Registro exitoso: " + response.data.message);
            setRegistro({
                name: "",
                email: "",
                birthdate: "",
                nDni: "",
                userName: "",
                password: ""
            });
        } catch (error) {
            alert("❌ Error en el registro: " + (error.response?.data?.message || error.message));
        }
    };


    return (
        <form onSubmit={handleOnSubmit} className={styles.formContainer}>
            <h2>REGISTRO</h2>

            <div className={styles.formGroup}>
                <label>Name</label>
                <input
                    type="text"
                    value={registro.name}
                    name="name"
                    placeholder="Lalo Landa"
                    onChange={handleInputChange}
                />
                {errors.name && <p style={{ color: "#8B0000" }}>{errors.name}</p>}
            </div>

            <div className={styles.formGroup}>
                <label>Email</label>
                <input
                    type="email"
                    value={registro.email}
                    name="email"
                    placeholder="lalo@example.com"
                    onChange={handleInputChange}
                />
                {errors.email && <p style={{ color: "#8B0000" }}>{errors.email}</p>}
            </div>

            <div className={styles.formGroup}>
                <label>Birthday</label>
                <input
                    type="date"
                    value={registro.birthdate}
                    name="birthdate"
                    min="1900-01-01"
                    max="2025-12-31"
                    onChange={handleInputChange}
                />
                {errors.birthdate && <p style={{ color: "#8B0000" }}>{errors.birthdate}</p>}
            </div>

            <div className={styles.formGroup}>
                <label>DNI</label>
                <input
                    type="number"
                    name="nDni"
                    value={registro.nDni}
                    placeholder="123456789"
                    onChange={handleInputChange}
                />
                {errors.nDni && <p style={{ color: "#8B0000" }}>{errors.nDni}</p>}
            </div>

            <div className={styles.formGroup}>
                <label>Username</label>
                <input
                    type="text"
                    name="userName"
                    value={registro.userName}
                    placeholder="lalo1234"
                    onChange={handleInputChange}
                />
                {errors.userName && <p style={{ color: "#8B0000" }}>{errors.userName}</p>}
            </div>

            <div className={styles.formGroup}>
                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={registro.password}
                    placeholder="******"
                    onChange={handleInputChange}
                />
                {errors.password && <p style={{ color: "#8B0000" }}>{errors.password}</p>}
            </div>
            <button type="submit" className={styles.submitBtn}>Submit</button>
        </form>
    );

}

export default Register;