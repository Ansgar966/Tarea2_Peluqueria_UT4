
const fotos = [
    "img/pixie.jpg",
    "img/bob.jpg",
    "img/ondas.jpg",
    "img/rizos.jpg",
    "img/recogido.jpg"
];

const nombres = [
    "Corte pixie",
    "Corte bob",
    "Ondas suaves",
    "Rizos definidos",
    "Recogido bajo"
];

let indice = 0;

const imagen = document.querySelector("#visor");
const nombreEstilo = document.querySelector("#nombre-estilo");
const boton = document.querySelector("#siguiente");

boton.addEventListener("click", function() {
    indice++;

    if (indice >= fotos.length) {
        indice = 0;
    }

    imagen.src = fotos[indice];
    imagen.alt = nombres[indice];
    nombreEstilo.textContent = nombres[indice];
});
