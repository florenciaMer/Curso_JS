let descuento = 0
let arrayProductos = []
let prod = {}
let condicion = ""
let productoEncontrado = ""
let arrayConDescuento = []
let busqueda = ""
let confirma = ""

let productosMostrados = []

class Producto {
    static id = 0

    constructor(nombre, tamano, color, precio, rubro, img) {
        this.id = ++Producto.id
        this.nombre = nombre
        this.tamano = tamano
        this.color = color
        this.precio = Number(precio)
        this.rubro = rubro
        this.img = img
    }
}

// CARGA INICIAL DE PRODUCTOS

async function cargarProductos() {
    try {
        let respuesta = await fetch("./json/productos.json")

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el archivo JSON")
        }

        let productos = await respuesta.json()

        arrayProductos = productos

        localStorage.setItem("arrayProductosJson", JSON.stringify(arrayProductos))

        mostrarProductos(arrayProductos)

        Swal.fire({
            title: "¡Productos agregados!",
            text: `Se cargaron ${arrayProductos.length} productos`,
            icon: "success"
        })

    } catch (error) {
        Swal.fire({
            title: "Error al cargar los productos",
            text: error.message,
            icon: "error"
        })
    }
}

cargarProductos()

// CONSTRUIR UNA TARJETA DE PRODUCTO

function construirCard(producto, indice) {
    return `
        <div class="card m-2 card-producto">
            <img
                src="./${producto.img}"
                class="card-img-top imagen-producto"
                alt="${producto.nombre}"
            >

            <div class="card-body">
                <h5 class="card-title">
                    ${producto.nombre} - ${producto.color}
                    Talle: ${producto.tamano} $${producto.precio}
                </h5>

                <button
                    type="button"
                    class="btn btn-primary btn-agregar"
                    data-indice="${indice}"
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    `
}

// MOSTRAR PRODUCTOS

function mostrarProductos(arrayProductos) {
    let container = document.querySelector(".container_productos")

    container.innerHTML = ""

    productosMostrados = arrayProductos

    if (arrayProductos.length === 0) {
        container.innerHTML = `
            <p class="mensaje-error">
                No se encontraron productos.
            </p>
        `
        return
    }

    arrayProductos.forEach((producto, indice) => {
        container.innerHTML += construirCard(producto, indice)
    })
}

// EVENTO DE LOS BOTONES AGREGAR AL CARRITO

let container = document.querySelector(".container_productos")

container.addEventListener("click", (e) => {
    let boton = e.target.closest(".btn-agregar")

    if (boton) {
        let indice = Number(boton.dataset.indice)
        let producto = productosMostrados[indice]

        if (producto) {
            agregarAlCarrito(producto)
        }
    }
})

// BÚSQUEDA POR CATEGORÍA

let busquedaCategoria = document.getElementById("busquedaCategoria")

busquedaCategoria.addEventListener("change", () => {
    let categoriaBuscada = busquedaCategoria.value.toLowerCase().trim()
    let buscados = []

    if (categoriaBuscada === "todas") {
        buscados = arrayProductos
    } else {
        buscados = arrayProductos.filter(producto =>
            producto.rubro.toLowerCase().trim() === categoriaBuscada
        )
    }

    mostrarProductos(buscados)
})

// BÚSQUEDA POR PRECIO

let btnBuscarPrecio = document.getElementById("btnBuscarPrecio")
let desde = document.getElementById("desde")
let hasta = document.getElementById("hasta")

btnBuscarPrecio.onclick = () => {
    try {
        let buscadosPrecio = arrayProductos.filter(producto =>
            producto.precio >= Number(desde.value) &&
            producto.precio <= Number(hasta.value)
        )

        mostrarProductos(buscadosPrecio)

        if (buscadosPrecio.length === 0) {
            Swal.fire({
                title: "¡Atención!",
                text: "No se encontraron productos en ese rango de precios",
                icon: "error"
            })
        }

    } catch (error) {
        console.log("Ocurrió un error:", error)

        Swal.fire({
            title: "Error!",
            text: "Se produjo un error al buscar los productos",
            icon: "error"
        })

    } finally {
        console.log("Finalizó la búsqueda de productos")
    }
}

// CARRITO

let arrayCarrito = JSON.parse(localStorage.getItem("carrito")) || []

function agregarAlCarrito(producto) {
    let encontrado = arrayCarrito.find(item =>
        item.producto.id == producto.id
    )

    if (encontrado) {
        encontrado.cantidad++
    } else {
        arrayCarrito.push({
            producto: producto,
            cantidad: 1
        })
    }

    localStorage.setItem("carrito", JSON.stringify(arrayCarrito))

    let cant = 0

    for (let item of arrayCarrito) {
        cant = cant + item.cantidad
    }

    document.getElementById("contador_carrito").innerHTML = cant

    setTimeout(() => {
        console.log("Working!")
    }, 3000)

    localStorage.setItem("contador_carrito", JSON.stringify(cant))

    Swal.fire({
        title: "¡Producto agregado!",
        text: producto.nombre + " se agregó al carrito",
        icon: "success"
    })
}

// CONTADOR DEL CARRITO

let img_carrito = document.getElementById("img_carrito")

let cant = JSON.parse(localStorage.getItem("contador_carrito")) || 0

document.getElementById("contador_carrito").innerHTML = cant