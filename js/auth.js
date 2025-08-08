document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita el envío del formulario por defecto

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Simulación de autenticación (reemplazar con lógica real)
    const usuarios = [
        { email: "usuario@correo.com", password: "123456" },
        { email: "admin@correo.com", password: "admin123" }
    ];

    const usuarioValido = usuarios.find(user => user.email === email && user.password === password);

    if (usuarioValido) {
        window.location.href = "index.html"; // Redirige al dashboard
    } 
});
