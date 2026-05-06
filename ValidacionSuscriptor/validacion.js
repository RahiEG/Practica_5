const form = document.getElementById("formSuscripcion");
const mensajeError = document.getElementById("mensajeError");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const correo = form.correo.value.trim();
    const edadTexto = form.edad.value.trim();

    mensajeError.textContent = "";
    mensajeError.style.color = "red";

    if (correo === "") {
        mensajeError.textContent = "El correo no puede estar vacío";
        return;
    }

    if (edadTexto === "") {
        mensajeError.textContent = "Debes escribir tu edad";
        return;
    }

    const edad = parseInt(edadTexto);

    if (isNaN(edad)) {
        mensajeError.textContent = "La edad debe ser un número válido";
        return;
    }

    if (edad <= 18) {
        mensajeError.textContent = "Debes ser mayor de 18 años";
        return;
    }

    mensajeError.style.color = "green";
    mensajeError.textContent = "¡Suscripción exitosa!";
});