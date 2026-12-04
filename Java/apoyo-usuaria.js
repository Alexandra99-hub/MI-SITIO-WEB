const listaContactos = document.getElementById("listaContactos");
const listaVacia = document.getElementById("listaVacia");
const dialogoContacto = document.getElementById("dialogoContacto");
const formularioContacto = document.getElementById("formularioContacto");
const nombreContacto = document.getElementById("nombreContacto");
const telefonoContacto = document.getElementById("telefonoContacto");
const activarRed = document.getElementById("activarRed");
const inactivarRed = document.getElementById("inactivarRed");

function actualizarListaVacia() {
    listaVacia.hidden = listaContactos.children.length > 0;
}

function crearContacto(nombre, telefono) {
    const fila = document.createElement("li");
    fila.className = "contacto";

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");

    const icono = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icono.setAttribute("viewBox", "0 0 48 48");
    const cabeza = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    cabeza.setAttribute("cx", "24");
    cabeza.setAttribute("cy", "16");
    cabeza.setAttribute("r", "11");
    const cuerpo = document.createElementNS("http://www.w3.org/2000/svg", "path");
    cuerpo.setAttribute("d", "M5 45c0-11 8-18 19-18s19 7 19 18");
    icono.append(cabeza, cuerpo);
    avatar.append(icono);

    const datos = document.createElement("span");
    datos.className = "datos-contacto";
    const nombreTexto = document.createElement("strong");
    nombreTexto.textContent = nombre;
    const telefonoTexto = document.createElement("span");
    telefonoTexto.textContent = telefono;
    datos.append(nombreTexto, telefonoTexto);

    const separador = document.createElement("span");
    separador.className = "separador";
    separador.setAttribute("aria-hidden", "true");

    const eliminar = document.createElement("button");
    eliminar.className = "eliminar";
    eliminar.type = "button";
    eliminar.setAttribute("aria-label", `Eliminar a ${nombre}`);
    eliminar.textContent = "▤";
    eliminar.addEventListener("click", function() {
        fila.remove();
        actualizarListaVacia();
    });

    fila.append(avatar, datos, separador, eliminar);
    listaContactos.append(fila);
    actualizarListaVacia();
}

document.querySelectorAll(".contacto .eliminar").forEach(function(boton) {
    boton.addEventListener("click", function() {
        boton.closest(".contacto").remove();
        actualizarListaVacia();
    });
});

function seleccionarEstado(activo) {
    activarRed.classList.toggle("seleccionado", activo);
    activarRed.setAttribute("aria-pressed", String(activo));
    inactivarRed.classList.toggle("seleccionado", !activo);
    inactivarRed.setAttribute("aria-pressed", String(!activo));
}

activarRed.addEventListener("click", function() {
    seleccionarEstado(true);
});

inactivarRed.addEventListener("click", function() {
    seleccionarEstado(false);
});

document.getElementById("abrirFormulario").addEventListener("click", function() {
    dialogoContacto.showModal();
    nombreContacto.focus();
});

document.getElementById("cancelarContacto").addEventListener("click", function() {
    dialogoContacto.close();
    formularioContacto.reset();
});

formularioContacto.addEventListener("submit", function(event) {
    event.preventDefault();
    crearContacto(nombreContacto.value.trim(), telefonoContacto.value.trim());
    formularioContacto.reset();
    dialogoContacto.close();
});
