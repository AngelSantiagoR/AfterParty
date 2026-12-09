// Cambia el campo entre texto y contraseña.
function mostrarContrasena() {
    var campo = document.getElementById('contrasena');
    var casilla = document.getElementById('mostrar');

    if (casilla.checked) {
        campo.type = 'text';
    } else {
        campo.type = 'password';
    }
}

// Los botones solo muestran un aviso. No hay conexión a un servidor.
function mostrarAviso(mensaje) {
    document.getElementById('aviso').textContent = mensaje;
}
