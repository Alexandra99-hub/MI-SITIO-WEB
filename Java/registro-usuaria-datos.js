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

const paginaInicioRegistro = sessionStorage.getItem("registroRol") === "apoyo"
    ? "./inicio-sesion-apoyo.html"
    : "./inicio-sesion-usuaria.html";

document.querySelector(".encabezado .volver").href = paginaInicioRegistro;
document.querySelector(".iniciar a").href = paginaInicioRegistro;

const formularioRegistro = document.getElementById("formRegistroUsuaria");

if (formularioRegistro) {
    formularioRegistro.addEventListener("submit", function(event) {
        event.preventDefault();
        window.location.href = "./registro-validar.html";
    });
}