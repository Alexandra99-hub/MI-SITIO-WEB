/* ===================================== */
/* RECUPERACIÓN Y VERIFICACIÓN - SGW     */
/* ===================================== */

// GENERAR CÓDIGO DE VERIFICACIÓN

const formularioRecuperar = document.getElementById("formRecuperar");

if (formularioRecuperar) {

    formularioRecuperar.addEventListener("submit", function(event) {

        event.preventDefault();

        const correo = document.getElementById("correo").value.trim();

        const codigo = String(Math.floor(100000 + Math.random() * 900000));

        sessionStorage.setItem("codigoAdmin", codigo);
        sessionStorage.setItem("correoAdmin", correo);

        alert("Tu código de verificación es: " + codigo);

        window.location.href = "./codigo-admin.html";

    });

}


// VERIFICAR CÓDIGO

const formularioCodigo = document.getElementById("formCodigo");

if (formularioCodigo) {

    formularioCodigo.addEventListener("submit", function(event) {

        event.preventDefault();

        const codigoIngresado = document.getElementById("codigo").value.trim();

        const codigoGuardado = sessionStorage.getItem("codigoAdmin");

        if (!codigoGuardado) {

            alert("Primero debes solicitar un código.");

            window.location.href = "./contraseña-admin.html";

            return;

        }

        if (codigoIngresado === codigoGuardado) {

            sessionStorage.setItem("codigoVerificado", "true");

            alert("¡Código verificado correctamente!");

            window.location.href = "./contraseña-nueva-admin.html";

        } else {

            alert("El código ingresado es incorrecto.");

        }

    });

}


// REENVIAR CÓDIGO

const reenviar = document.getElementById("reenviarCodigo");

if (reenviar) {

    reenviar.addEventListener("click", function(event) {

        event.preventDefault();

        const codigo = String(Math.floor(100000 + Math.random() * 900000));

        sessionStorage.setItem("codigoAdmin", codigo);

        alert("Tu nuevo código es: " + codigo);

    });

}