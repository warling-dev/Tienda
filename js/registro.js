import { registrarUsuario } from "../database.js";

document.addEventListener("DOMContentLoaded", () => {
    const registroForm = document.getElementById("registro-form");

    registroForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            registrarUsuario(nombre, email, password);
            alert("Usuario registrado exitosamente.");
            window.location.href = "login.html";
        } catch (error) {
            alert(error.message);
        }
    });
});
