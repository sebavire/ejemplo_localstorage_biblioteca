// Array para los libros:
let libros = [];

//Marca si se está editando (true) un objeto 
// o no (false)
let editando = false;

//Posición del objeto a eliminar en la lista: 
let indiceEditando = -1;

// Cuando carga la página → cargar desde LocalStorage
document.addEventListener("DOMContentLoaded", () => {
    //Obtiene los libros guardados:
    const librosGuardados = localStorage.getItem("libros");
    if (librosGuardados) {
        //Convierte un JSON a un objeto o array de objetos:
        libros = JSON.parse(librosGuardados);
        //llama al método para mostrar los obejtos del array:
        mostrarLibros();
    }
});

// Mostrar los objetos en pantalla como cards
function mostrarLibros() {
    //Busca el contenedor en la página html por id:
    const contenedor = document.getElementById("contenedorLibros");
    //Limpia antes de volver a mostrar
    contenedor.innerHTML = "";

    libros.forEach((libro, index) => {
        //Para cada objeto se crea una card, 
        //para mostrar su información:
        const card = document.createElement("div");
        card.innerHTML = `
            <h3>Título:</h3>
            <p>${libro.titulo}</p>
            <h3>Año:</h3>
            <p>${libro.año}</p>
            <h3>Autor:</h3>
            <p>${libro.autor}</p>
            <button onclick="eliminarLibro(${index})">Eliminar</button>
            <button onclick="editarLibro(${index})">Modificar</button>
            <hr>`;
        //Agrega la card al contenedor:
        contenedor.appendChild(card);
    });
}

// Capturar el formulario:
const form = document.getElementById("formLibro");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    //Se obtienen los datos del formulario:
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
    const año = document.getElementById("año").value;

    //Se comprueba si se está en modo de edición:
    if (editando) {
        //Se modifica un objeto existente:
        libros[indiceEditando] = { titulo, autor, año };
        editando = false;
        indiceEditando = -1;
    } else {
        //Se crea un nuevo objeto:
        const libro = { titulo, autor, año };
        //Se agrega al array:
        libros.push(libro);
    }

    //Se guarda en local storage
    localStorage.setItem("libros", JSON.stringify(libros));
    //Se actualiza el listado de objetos:
    mostrarLibros();
    //Se limpia el formulario
    form.reset();
});

// Eliminar un objeto del array:
function eliminarLibro(i) {
    //Elimina 1 elemento desde la posición i
    libros.splice(i, 1);
    //Guarda el array en el local storage
    localStorage.setItem("libros", JSON.stringify(libros));
    //Actualiza el listado de objetos
    mostrarLibros();
}

// Modificar un elemento de la colección:
function editarLibro(i) {
    //Se obtiene el elemento en la posición i:
    const libro = libros[i];
    //Se establecen los valores de los atributos en el formulario:
    document.getElementById("titulo").value = libro.titulo;
    document.getElementById("autor").value = libro.autor;
    document.getElementById("año").value = libro.año;

    //Se marca que se está editando un objeto:
    editando = true;
    //Se guarda la posición del elemento modifciado:
    indiceEditando = i;
}

//Evento del botón cancelar:
document.getElementById("cancelarEdicion").addEventListener("click", () => {
    // Limpiar los campos del formulario:
    form.reset();
    // Salir del modo edición:
    editando = false;
    // Resetear el índice:
    indiceEdicion = -1;    
});