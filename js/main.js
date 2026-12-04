
let descuento = 0
let arrayProductos = []
let prod = {}
let condicion = ""
let productoEncontrado = ""
let arrayConDescuento = []
let busqueda = ""
let confirma = ""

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

        let respuesta = await fetch("./productos.json")

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el archivo JSON")
        }

        let productos = await respuesta.json()

        arrayProductos = productos

        localStorage.setItem("arrayProductosJson", JSON.stringify(arrayProductos))

        mostrarProductos(arrayProductos)

        console.log("Productos cargados:", arrayProductos)

    } catch (error) {

        console.log("Error al cargar los productos:", error)

    }
}

cargarProductos()

// MOSTRAR PRODUCTOS

function mostrarProductos(arrayProductos) {

    let container = document.querySelector(".container_productos")

    container.innerHTML = ""

    for (let producto of arrayProductos) {

        let card = document.createElement("div")
        card.className = "card m-2"
        card.style.width = "18rem"

        let img = document.createElement("img")
        img.src = "./" + producto.img
        img.className = "card-img-top"
        img.alt = producto.nombre

        let div = document.createElement("div")
        div.className = "card-body"

        let h5 = document.createElement("h5")
        h5.className = "card-title"
        h5.innerHTML = producto.nombre + " - " + producto.color +
            " Talle: " + producto.tamano + " $ " + producto.precio

        let a = document.createElement("a")
        a.href = "#"
        a.className = "btn btn-primary"
        a.innerHTML = "Agregar al carrito"

        a.onclick = () => agregarAlCarrito(producto)

        div.appendChild(h5)
        div.appendChild(a)

        card.appendChild(img)
        card.appendChild(div)

        container.appendChild(card)
    }
}
// busqueda
let busquedaCategoria = document.getElementById("busquedaCategoria");
let container = document.querySelector(".container_productos");
busquedaCategoria.addEventListener("change", () => {

    let categoriaBuscada = busquedaCategoria.value;
    let buscados = [];

    if (categoriaBuscada == "todas") {

        buscados = arrayProductos;

    } else {

        buscados = arrayProductos.filter(producto =>
            producto.rubro.toLowerCase().trim() === categoriaBuscada
        );
    }
    // Limpio los productos anteriores
    container.innerHTML = "";

    if (buscados.length > 0) {

        buscados.forEach(producto => {

            let card = document.createElement("div")
            card.className = "card m-2"
            card.style.width = "18rem"

            let img = document.createElement("img")
            img.src = "./" + producto.img
            img.className = "card-img-top"
            img.alt = producto.nombre

            let div = document.createElement("div")
            div.className = "card-body"

            let h5 = document.createElement("h5")
            h5.className = "card-title"
            h5.innerHTML = producto.nombre + " - " + producto.color +
                " Talle: " + producto.tamano + " $ " + producto.precio

            let a = document.createElement("a")
            a.href = "#"
            a.className = "btn btn-primary"
            a.innerHTML = "Agregar al Carrito"
            a.onclick = () => agregarAlCarrito(producto);

            a.onclick = () => agregarAlCarrito(producto)
            div.appendChild(h5)
            div.appendChild(a)

            card.appendChild(img)
            card.appendChild(div)

            container.appendChild(card)
        
        });

    } else {
        container.innerHTML = "<p class='text-danger m-2'>Categoría no encontrada.</p>";
    }
});

// busqueda por precio

let btnBuscarPrecio = document.getElementById("btnBuscarPrecio")
let desde = document.getElementById("desde")
let hasta = document.getElementById("hasta")

btnBuscarPrecio.onclick = () => {

    try {

        let buscadosPrecio = arrayProductos.filter(producto =>
            producto.precio >= Number(desde.value) &&
            producto.precio <= Number(hasta.value)
        )

        if (buscadosPrecio.length > 0) {

            container.innerHTML = ""

            buscadosPrecio.forEach(producto => {

                let card = document.createElement("div")
                card.className = "card m-2"
                card.style.width = "18rem"

                
            let img = document.createElement("img")
            img.src = "./" + producto.img
            img.className = "card-img-top"
            img.alt = producto.nombre

            let div = document.createElement("div")
            div.className = "card-body"

            let h5 = document.createElement("h5")
            h5.className = "card-title"
            h5.innerHTML = producto.nombre + " - " + producto.color +
                " Talle: " + producto.tamano + " $ " + producto.precio

            let a = document.createElement("a")
            a.href = "#"
            a.className = "btn btn-primary"
            a.innerHTML = "Agregar al Carrito"
            a.onclick = () => agregarAlCarrito(producto);

            a.onclick = () => agregarAlCarrito(producto)
            div.appendChild(h5)
            div.appendChild(a)

            card.appendChild(img)
            card.appendChild(div)

            container.appendChild(card)
        

            })

        } else {
            alert("No se encontraron productos en ese rango de precios")
        }

    } catch (error) {

        console.log("Ocurrió un error:", error)
        alert("Se produjo un error al buscar los productos")

    } finally {

        console.log("Finalizó la búsqueda de productos")

    }
}


// carrito
let arrayCarrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarAlCarrito(producto) {

    console.log("Producto seleccionado:", producto);

    let encontrado = arrayCarrito.find(item => item.producto.id == producto.id);

    if (encontrado) {
        encontrado.cantidad++;
    } else {
        arrayCarrito.push({
            producto: producto,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(arrayCarrito));

    let cant = 0;

    for (let item of arrayCarrito) {
        cant = cant + item.cantidad
    }

    document.getElementById("contador_carrito").innerHTML = cant

    setTimeout(() => {
    console.log("Working!");
    }, 3000)

    localStorage.setItem("contador_carrito", JSON.stringify(cant))
    Swal.fire({
    title: "¡Producto agregado!",
    text: producto.nombre + " se agregó al carrito",
    icon: "success"
})   
}

let img_carrito = document.getElementById("img_carrito");










// CARRITO

let cant = JSON.parse(localStorage.getItem("contador_carrito")) || 0

document.getElementById("contador_carrito").innerHTML = cant

