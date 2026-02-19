// Validación simple del formulario
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const pass = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (pass !== confirm) {
        alert("Las contraseñas no coinciden. Intenta nuevamente.");
        return;
    }

    alert("Registro exitoso ✅");
    window.location.href = "index.html"; // redirige al login
});
