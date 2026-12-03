const botonMenu = document.getElementById("botonMenu");
const panelMenu = document.getElementById("panelMenu");
const cerrarMenu = document.getElementById("cerrarMenu");
const botonSOS = document.getElementById("botonSOS");
const cancelarAlarma = document.getElementById("cancelarAlarma");
const sonidoAlarma = document.getElementById("sonidoAlarma");
const modoSilencioso = document.getElementById("modoSilencioso");
const estadoAlarma = document.getElementById("estadoAlarma");
let contextoAudio;
let osciladorSirena;
let intervaloSirena;
let temporizadorEstado;
let alarmaActiva = false;
let gestoSOS;
const distanciaMinimaSOS = 60;
const duracionMensajeCancelada = 2 * 60 * 1000;

function mostrarMenu(abierto) {
    panelMenu.hidden = !abierto;
    botonMenu.setAttribute("aria-expanded", String(abierto));
    if (abierto) {
        cerrarMenu.focus();
    } else {
        botonMenu.focus();
    }
}

botonMenu.addEventListener("click", function() {
    mostrarMenu(panelMenu.hidden);
});

cerrarMenu.addEventListener("click", function() {
    mostrarMenu(false);
});

document.addEventListener("click", function(event) {
    if (!panelMenu.hidden && !panelMenu.contains(event.target) && !botonMenu.contains(event.target)) {
        mostrarMenu(false);
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && !panelMenu.hidden) {
        mostrarMenu(false);
    }
});

function mostrarEstadoTemporal(texto) {
    window.clearTimeout(temporizadorEstado);
    estadoAlarma.textContent = texto;
    temporizadorEstado = window.setTimeout(function() {
        estadoAlarma.textContent = "";
        temporizadorEstado = null;
    }, duracionMensajeCancelada);
}

async function iniciarSirenaDeRespaldo() {
    const AudioContexto = window.AudioContext || window.webkitAudioContext;
    if (!AudioContexto) {
        throw new Error("Este navegador no permite generar la alarma de respaldo.");
    }

    contextoAudio = contextoAudio || new AudioContexto();
    await contextoAudio.resume();

    const ganancia = contextoAudio.createGain();
    osciladorSirena = contextoAudio.createOscillator();
    osciladorSirena.type = "triangle";
    osciladorSirena.frequency.value = 700;
    ganancia.gain.value = 0.18;
    osciladorSirena.connect(ganancia);
    ganancia.connect(contextoAudio.destination);
    osciladorSirena.start();

    let tonoAlto = false;
    intervaloSirena = window.setInterval(function() {
        if (!osciladorSirena) return;
        osciladorSirena.frequency.setTargetAtTime(
            tonoAlto ? 1300 : 700,
            contextoAudio.currentTime,
            0.12
        );
        tonoAlto = !tonoAlto;
    }, 600);
}

function detenerSirenaDeRespaldo() {
    window.clearInterval(intervaloSirena);
    intervaloSirena = null;
    if (osciladorSirena) {
        osciladorSirena.stop();
        osciladorSirena.disconnect();
        osciladorSirena = null;
    }
}

async function activarSOS() {
    if (alarmaActiva) return;
    window.clearTimeout(temporizadorEstado);
    temporizadorEstado = null;
    if (modoSilencioso.checked) {
        alarmaActiva = true;
        modoSilencioso.disabled = true;
        cancelarAlarma.hidden = false;
        estadoAlarma.textContent = "Alerta SOS activada en silencio";
        return;
    }

    sonidoAlarma.currentTime = 0;

    try {
        await sonidoAlarma.play();
    } catch (error) {
        console.warn("Se usará la sirena generada porque no se pudo reproducir el archivo:", error);
        try {
            await iniciarSirenaDeRespaldo();
        } catch (errorRespaldo) {
            console.error("No se pudo iniciar la alarma SOS:", errorRespaldo);
            estadoAlarma.textContent = "No se pudo iniciar la alarma. Verifica el volumen o prueba otro navegador.";
            return;
        }
    }

    alarmaActiva = true;
    modoSilencioso.disabled = true;
    cancelarAlarma.hidden = false;
    estadoAlarma.textContent = "Alarma SOS activada";
}

function restablecerPosicionSOS() {
    botonSOS.classList.remove("siguiendo-puntero");
    botonSOS.style.transform = "translate(0px, 0px)";
}

botonSOS.addEventListener("pointerdown", function(event) {
    if (alarmaActiva || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;

    event.preventDefault();
    botonSOS.classList.add("siguiendo-puntero");
    gestoSOS = {
        pointerId: event.pointerId,
        inicioX: event.clientX,
        inicioY: event.clientY,
        listo: false
    };
    botonSOS.setPointerCapture(event.pointerId);
    estadoAlarma.textContent = "Sigue deslizando para activar el SOS";
});

botonSOS.addEventListener("pointermove", function(event) {
    if (!gestoSOS || gestoSOS.pointerId !== event.pointerId) return;

    const desplazamientoX = event.clientX - gestoSOS.inicioX;
    const desplazamientoY = event.clientY - gestoSOS.inicioY;
    botonSOS.style.transform = `translate(${desplazamientoX}px, ${desplazamientoY}px)`;

    const distancia = Math.hypot(desplazamientoX, desplazamientoY);
    const listo = distancia >= distanciaMinimaSOS;
    if (listo !== gestoSOS.listo) {
        gestoSOS.listo = listo;
        estadoAlarma.textContent = listo
            ? "Suelta para activar el SOS"
            : "Sigue deslizando para activar el SOS";
    }
});

botonSOS.addEventListener("pointerup", function(event) {
    if (!gestoSOS || gestoSOS.pointerId !== event.pointerId) return;

    const distancia = Math.hypot(event.clientX - gestoSOS.inicioX, event.clientY - gestoSOS.inicioY);
    gestoSOS = null;
    restablecerPosicionSOS();
    if (distancia >= distanciaMinimaSOS) {
        activarSOS();
    } else {
        estadoAlarma.textContent = "Desliza al menos 60 px para activar el SOS";
    }
});

function cancelarGestoSOS(event) {
    if (gestoSOS && gestoSOS.pointerId === event.pointerId) {
        gestoSOS = null;
        restablecerPosicionSOS();
        estadoAlarma.textContent = "";
    }
}

botonSOS.addEventListener("pointercancel", cancelarGestoSOS);
botonSOS.addEventListener("lostpointercapture", cancelarGestoSOS);

botonSOS.addEventListener("click", function(event) {
    if (event.detail === 0) activarSOS();
});

cancelarAlarma.addEventListener("click", function() {
    sonidoAlarma.pause();
    sonidoAlarma.currentTime = 0;
    detenerSirenaDeRespaldo();
    alarmaActiva = false;
    modoSilencioso.disabled = false;
    cancelarAlarma.hidden = true;
    mostrarEstadoTemporal("Alarma cancelada");
});
