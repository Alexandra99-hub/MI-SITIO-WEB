let codigo = Math.floor(1000 + Math.random() * 9000);

alert("Tu código de verificación es: " + codigo);

const formulario = document.getElementById("formulario");
const casillas = document.querySelectorAll(".codigo");
const mensaje = document.getElementById("mensaje");
const btnReenviar = document.getElementById("btnReenviar");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    let codigoIngresado = "";

    casillas.forEach(function (casilla) {
        codigoIngresado += casilla.value;
    });

    if (codigoIngresado == codigo) {

        mensaje.textContent = "¡Código verificado correctamente!";
        mensaje.style.color = "green";

        sessionStorage.setItem("codigoVerificado", "true");

    } else {

        mensaje.textContent = "Código incorrecto. Intenta nuevamente.";
        mensaje.style.color = "red";

    }

});

btnReenviar.addEventListener("click", function () {

    codigo = Math.floor(1000 + Math.random() * 9000);

    alert("Tu nuevo código es: " + codigo);
});