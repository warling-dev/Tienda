// Simulación de verificación de usuario admin
const esAdmin = true; // Cambiar a `false` para usuarios no admin

document.addEventListener('DOMContentLoaded', () => {
    const formularioSeccion = document.getElementById('formulario');
    if (!esAdmin) {
        formularioSeccion.style.display = 'none'; // Ocultar formulario si no es admin
    }
});
