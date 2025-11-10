// Array para los libros:
let libros = [];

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

    //Se crea un objeto:
    const libro = { titulo, autor, año };

    //Se agrega al array:
    libros.push(libro);

    //Se guarda en local storage
    guardarLocalStorage();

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
    guardarLocalStorage();
    //Actualiza el listado de objetos
    mostrarLibros();
}

// Guardar en LocalStorage
function guardarLocalStorage() {
    //Convierte el array de objetos a JSON
    //Luego lo guarda en el local storage
    localStorage.setItem("libros", JSON.stringify(libros));
}
