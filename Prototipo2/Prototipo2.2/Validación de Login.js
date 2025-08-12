function handleLogin(event) {
    event.preventDefault();
    let isValid = true;
        // Validar email
    if (!email.value.includes('@')) {
        emailError.textContent = 'Ingresa un correo válido';
        email.setAttribute('aria-invalid', 'true');
        isValid = false;
    }    
    // Validar contraseña
    if (password.value.length < 8) {
        passwordError.textContent = 'La contraseña debe tener al menos 8 caracteres';
        password.setAttribute('aria-invalid', 'true');
        isValid = false;
    }
}
