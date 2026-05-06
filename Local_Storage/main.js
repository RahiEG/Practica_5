const saludo = document.getElementById("saludo");
const input = document.getElementById("inputNombre");
const boton = document.getElementById("btnGuardar");

// Mostrar nombre guardado
const nombreGuardado = localStorage.getItem("nombre");

if (nombreGuardado) {
    saludo.textContent = "Hola, " + nombreGuardado;
}

// Evento del botón
boton.addEventListener("click", function () {

    const nombre = input.value;

    if (nombre === "") {
        alert("Por favor escribe tu nombre");
    } else {
        localStorage.setItem("nombre", nombre);
        saludo.textContent = "Hola, " + nombre;
        input.value = "";
    }
});