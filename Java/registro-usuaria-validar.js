const correo = sessionStorage.getItem("registroCorreo");

document.getElementById("correoMostrar").textContent = correo;

const enlaceInicioSesion = document.getElementById("enlaceInicioSesion");
if (enlaceInicioSesion) {
    enlaceInicioSesion.href = sessionStorage.getItem("registroRol") === "apoyo"
        ? "./inicio-sesion-apoyo.html"
        : "./inicio-sesion-usuaria.html";
}

// Generar código de 4 números
let codigo = Math.floor(1000 + Math.random() * 9000);

alert("Tu código de verificación es: " + codigo);

// Botón verificar
document.getElementById("btnVerificar").addEventListener("click", function () {

    const casillas = document.querySelectorAll(".codigo");

    let codigoIngresado = "";

    casillas.forEach(function (casilla) {
        codigoIngresado += casilla.value;
    });

    if (codigoIngresado == codigo) {

        alert("¡Cuenta verificada correctamente!");

        sessionStorage.setItem("codigoVerificado", "true");

        window.location.href = "./registro-confirmar.html";

    } else {

        alert("Código incorrecto. Intenta nuevamente.");

    }

});

// Botón reenviar
document.getElementById("btnReenviar").addEventListener("click", function () {

    codigo = Math.floor(1000 + Math.random() * 9000);

    alert("Tu nuevo código es: " + codigo);

});