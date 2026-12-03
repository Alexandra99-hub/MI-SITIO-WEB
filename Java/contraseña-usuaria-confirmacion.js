const contrasena = document.getElementById("contrasena");
const btnMostrar = document.getElementById("btnMostrar");
const btnValidar = document.getElementById("btnValidar");
const mensaje = document.getElementById("mensaje");

// Mostrar u ocultar contraseña
btnMostrar.addEventListener("click", function () {

    if (contrasena.type === "password") {
        contrasena.type = "text";
    } else {
        contrasena.type = "password";
    }

});

// Comprobar requisitos
contrasena.addEventListener("input", function () {

    const texto = contrasena.value;

    const longitud = texto.length >= 8;
    const mayuscula = /[A-Z]/.test(texto);
    const numero = /[0-9]/.test(texto);

    document.getElementById("reqLongitud")
        .classList.toggle("cumplido", longitud);

    document.getElementById("reqMayuscula")
        .classList.toggle("cumplido", mayuscula);

    document.getElementById("reqNumero")
        .classList.toggle("cumplido", numero);

});

// Validar contraseña
btnValidar.addEventListener("click", function () {

    const texto = contrasena.value;

    if (texto === "") {
        mensaje.textContent = "Ingresa tu contraseña";
        return;
    }

    if (
        texto.length < 8 ||
        !/[A-Z]/.test(texto) ||
        !/[0-9]/.test(texto)
    ) {
        mensaje.textContent = "Tu contraseña no cumple los requisitos";
        return;
    }

    const passwordGuardada = sessionStorage.getItem("registroPassword");

    if (passwordGuardada && texto === passwordGuardada) {

        mensaje.textContent = "¡Contraseña validada correctamente!";

    } else {

        mensaje.textContent = "La contraseña no coincide";

    }

});
function mostrarPassword(id, boton) {

            const campo = document.getElementById(id);

            if (campo.type === "password") {
                campo.type = "text";
                boton.textContent = "◎";
            } else {
                campo.type = "password";
                boton.textContent = "◉";
            }

        }