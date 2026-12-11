/* ============ FORMULARIO DE GUSTOS ============ */

const form = document.getElementById("formularioGustos");

/* addEventListener permite detectar cuando
el usuario envía el formulario. */

form.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value;

    alert("¡Gracias por participar, " + nombre + "!");

    form.reset();

});


/* ============ CARRITO DE COMPRAS ============ */

/* Seleccionamos los elementos de nuestro HTML. */

const tarjeta = document.getElementById("tarjetaProducto");
const seleccionar = document.getElementById("seleccionarProducto");
const retirar = document.getElementById("retirarProducto");
const mensaje = document.getElementById("mensajeProducto");

const listaCarrito = document.getElementById("cartItems");
const contadorCarrito = document.getElementById("cartCount");
const totalCarrito = document.getElementById("cartTotal");
const carritoVacio = document.getElementById("cartEmpty");

/* Precio de los guantes Nike Vapor. */

const precioProducto = 1500;


/* ============ FUNCIÓN ACTUALIZAR CARRITO ============ */

function actualizarCarrito() {

    /* Contamos únicamente los productos agregados. */

    const cantidad = listaCarrito.querySelectorAll(".producto-carrito").length;

    contadorCarrito.textContent = cantidad;

    /* Calculamos el total de la compra. */

    const total = cantidad * precioProducto;

    totalCarrito.textContent = total.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });

    if (cantidad === 0) {

        if (carritoVacio) {
            carritoVacio.style.display = "block";
        }

        if (tarjeta) {
            tarjeta.classList.remove(
                "border", "border-success", "border-3"
            );
        }

    } else {

        if (carritoVacio) {
            carritoVacio.style.display = "none";
        }

        if (tarjeta) {
            tarjeta.classList.add(
                "border", "border-success", "border-3"
            );
        }

    }

}


/* ============ FUNCIÓN AGREGAR PRODUCTO ============ */

function agregarProducto() {

    /* Creamos un nuevo elemento HTML desde JavaScript. */

    const producto = document.createElement("li");

    producto.textContent = "Guantes Nike Vapor Jet 8.0 - $1,500";

    producto.classList.add(
        "list-group-item",
        "list-group-item-success",
        "producto-carrito"
    );

    /* Agregamos el producto al carrito. */

    listaCarrito.appendChild(producto);

    mensaje.textContent = "¡Guantes Nike Vapor agregados al carrito!";

    mensaje.classList.remove("text-danger");
    mensaje.classList.add("text-success");

    mensaje.style.display = "block";

    actualizarCarrito();

}


/* ============ FUNCIÓN RETIRAR PRODUCTO ============ */

function retirarProducto() {

    const productos = listaCarrito.querySelectorAll(".producto-carrito");

    const ultimoProducto = productos[productos.length - 1];

    /* Verificamos que exista un producto para retirar. */

    if (ultimoProducto) {

        ultimoProducto.remove();

        mensaje.textContent = "Guantes Nike Vapor retirados del carrito.";

    } else {

        mensaje.textContent = "El carrito está vacío.";

    }

    mensaje.classList.remove("text-success");
    mensaje.classList.add("text-danger");

    mensaje.style.display = "block";

    actualizarCarrito();

}


/* ============ EVENTOS DEL CARRITO ============ */

seleccionar.addEventListener("click", agregarProducto);

retirar.addEventListener("click", retirarProducto);

actualizarCarrito();


/* ============ GALERÍA INTERACTIVA ============ */

const urlImagen = document.getElementById("urlImagen");
const agregarImagen = document.getElementById("agregarImagen");
const galeria = document.getElementById("contenedorGaleria");

agregarImagen.addEventListener("click", function() {

    /* Obtenemos la dirección de la imagen. */

    const url = urlImagen.value.trim();

    /* Verificamos que la URL sea válida. */

    if (url === "" || !urlImagen.checkValidity() ||
        !/^https?:\/\//i.test(url)) {

        alert("Escribe una URL válida.");

        return;

    }

    /* Creamos un nuevo elemento de imagen. */

    const imagen = document.createElement("img");

    imagen.alt = "Imagen agregada por Juan Pablo Benítez";

    imagen.classList.add(
        "img-fluid",
        "rounded",
        "shadow-sm"
    );

    imagen.style.width = "100%";
    imagen.style.height = "220px";
    imagen.style.objectFit = "cover";

    /* Creamos una columna para la galería. */

    const columna = document.createElement("div");

    columna.classList.add("col");

    columna.appendChild(imagen);

    galeria.appendChild(columna);

    /* Si la imagen no carga, eliminamos la columna. */

    imagen.addEventListener("error", function() {

        columna.remove();

        alert("No se pudo cargar la imagen.");

    });

    imagen.src = url;

    urlImagen.value = "";

});


/* ============ LISTA INTERACTIVA DE PENDIENTES ============ */

const nuevaTarea = document.getElementById("nuevaTarea");
const agregarTarea = document.getElementById("agregarTarea");
const eliminarTarea = document.getElementById("eliminarTarea");
const listaTareas = document.getElementById("listaTareas");

/* Asignamos un identificador a cada tarea existente. */

Array.from(listaTareas.children).forEach(function(tarea, indice) {

    tarea.id = "tarea" + (indice + 1);

});

/* La numeración continúa después de las tareas existentes. */

let numeroTarea = listaTareas.children.length + 1;


/* ============ AGREGAR PENDIENTE ============ */

agregarTarea.addEventListener("click", function() {

    const texto = nuevaTarea.value.trim();

    /* Evitamos agregar una tarea vacía. */

    if (texto === "") {

        alert("Escribe un pendiente.");

        return;

    }

    /* Creamos una nueva tarea. */

    const tarea = document.createElement("li");

    tarea.textContent = texto;

    /* Asignamos un identificador único. */

    tarea.id = "tarea" + numeroTarea;

    numeroTarea++;

    tarea.classList.add(
        "list-group-item",
        "list-group-item-success"
    );

    /* Incorporamos la tarea a nuestra lista. */

    listaTareas.appendChild(tarea);

    nuevaTarea.value = "";

});


/* ============ ELIMINAR PENDIENTE ============ */

eliminarTarea.addEventListener("click", function() {

    const primeraTarea = listaTareas.firstElementChild;

    /* Verificamos que existan pendientes. */

    if (primeraTarea) {

        primeraTarea.remove();

    } else {

        alert("Ya no tienes pendientes.");

    }

});


/* ============ FIN DEL CÓDIGO ============ */

/* Juan Pablo Benítez */
/* Programación y Diseño de Aplicaciones */