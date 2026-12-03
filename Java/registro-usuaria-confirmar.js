const nombre = sessionStorage.getItem("registroNombre");
const verificado = sessionStorage.getItem("codigoVerificado");
const paginaInicio = sessionStorage.getItem("registroRol") === "apoyo"
    ? "./inicio-sesion-apoyo.html"
    : "./inicio-sesion-usuaria.html";

// Comprobar que la cuenta fue verificada
if (verificado !== "true") {

    alert("Primero debes verificar tu correo.");

    window.location.href = "./registro-datos.html";

} else {

    // Mostrar nombre de la usuaria
    document.getElementById("nombreMostrar").textContent = nombre;

}

document.querySelector(".volver").href = paginaInicio;

// Botón iniciar sesión
document.getElementById("btnIniciar").addEventListener("click", function () {

    window.location.href = paginaInicio;

});