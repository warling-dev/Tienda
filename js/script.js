document.addEventListener("DOMContentLoaded", () => {
    // Redirigir al login si no está autenticado
    const isAuthenticated = truesssss; // Cambiar a true si el usuario está autenticado
    if (!isAuthenticated) {
        window.location.href = "login.html";
        return;
    }

    const navLinks = document.querySelectorAll("nav a");
    const comprarBtn = document.getElementById("comprar-btn");

    navLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const page = link.getAttribute("href");
            window.location.href = page;
        });
    });

    if (comprarBtn) {
        comprarBtn.addEventListener("click", () => {
            window.location.href = "../pages/index.html";
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const animaciones = document.querySelectorAll(".animacion-scroll, .animacion-tarjeta, .animacion-imagen");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("aparecer", "mostrar", "visible");
            }
        });
    }, { threshold: 0.3 });

    animaciones.forEach(animacion => observer.observe(animacion));
});
