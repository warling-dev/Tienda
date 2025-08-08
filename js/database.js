const usuarios = [];

// Función para registrar un nuevo usuario
function registrarUsuario(nombre, email, password) {
    const usuarioExistente = usuarios.find(usuario => usuario.email === email);
    if (usuarioExistente) {
        throw new Error("El correo electrónico ya está registrado.");
    }
    usuarios.push({ nombre, email, password });
    console.log("Usuario registrado:", { nombre, email });
}

// Función para autenticar un usuario
function autenticarUsuario(email, password) {
    const usuario = usuarios.find(usuario => usuario.email === email && usuario.password === password);
    if (!usuario) {
        throw new Error("Correo o contraseña incorrectos.");
    }
    console.log("Usuario autenticado:", usuario);
    return usuario;
}

export { registrarUsuario, autenticarUsuario };
