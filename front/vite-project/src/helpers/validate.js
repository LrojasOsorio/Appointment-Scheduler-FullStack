export const validateRegister = (input) => {
    const errors = {};

    if (!input.name.trim()) {
        errors.name = "Nombre requerido";
    }

    if (!input.email.trim()) {
        errors.email = "Email requerido";
    } else if (!/\S+@\S+\.\S+/.test(input.email)) {
        errors.email = "Email inválido";
    }

    if (!input.birthdate) {
        errors.birthdate = "Fecha de nacimiento requerida";
    }

    if (!input.nDni.trim()) {
        errors.nDni = "Documento de identidad requerido";
    } else if (!/^\d{6,10}$/.test(input.nDni)) {
        errors.nDni = "Debe tener entre 6 y 10 dígitos";
    }

    if (!input.username.trim()) {
        errors.username = "Nombre de usuario requerido";
    }

    if (!input.password.trim()) {
        errors.password = "Contraseña requerida";
    } else if (input.password.length < 6) {
        errors.password = "Mínimo 6 caracteres";
    }

    if (input.birthdate) {
        const birthdate = new Date(input.birthdate);
        const today = new Date();

        let age = today.getFullYear() - birthdate.getFullYear();
        const m = today.getMonth() - birthdate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthdate.getDate())) {
            age--;
        }

        if (age < 18) {
            errors.birthdate = "Debes ser mayor de 18 años";
        }
    }



    return errors;
};

export const validateLogin = (input) => {
    const errores = {};
        if (!input.username.trim()) {
        errores.username = "Nombre de usuario requerido";
    }

     if (!input.password.trim()) {
        errores.password = "Contraseña requerida";
    } else if (input.password.length < 6) {
        errores.password = "Mínimo 6 caracteres";
    }
    return errores;
}
