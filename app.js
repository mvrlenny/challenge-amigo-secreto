// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = ["Jocs", "Marlen", "Michel", "Jina", "Mechy"];

function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);
    input.value = "";
    console.log("Lista de amigos:", amigos);
    

    // Llamar a la función que actualiza la lista
    mostrarAmigos();
}

function mostrarAmigos() {
    // Aqui obtiene el elemento de la lista
    let lista = document.getElementById("listaAmigos");

    // Aqui limpia la lista existente
    lista.innerHTML = "";

    // Recorre el arreglo y agrega elementos
    for (let i = 0; i < amigos.length; i++) {
        lista.innerHTML += `<li>${amigos[i]}</li>`;
    }
}

// Muestrar lista inicial al cargar
mostrarAmigos();

function sortearAmigo() {
    // Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert("No hay amigos disponibles para sortear.");
        return;
    }

    // Índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtiene el nombre sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // Este es el codigo para mostrar el resultado
    // en el elemento con id="resultado"
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>${amigoSorteado}</li>`;
}