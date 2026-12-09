
// CARRITO

let arrayCarrito = JSON.parse(localStorage.getItem("carrito")) || []

// MOSTRAR DETALLE DEL CARRITO

function verDetalleCarrito() {

    let container = document.querySelector(".container_carrito")

    container.innerHTML = `
        <h2>Detalle de Carrito</h2>
    `

    if (arrayCarrito.length === 0) {

        container.innerHTML += `
            <p class="mensaje-vacio">El carrito está vacío</p>
        `

        return
    }

    let total = 0

    for (let item of arrayCarrito) {

        total += item.producto.precio * item.cantidad

        container.innerHTML += `
            <div class="producto-carrito">
                <img src="../${item.producto.img}" alt="${item.producto.nombre}">

                <div class="datos-producto">
                    <h5>${item.producto.nombre}</h5>
                    <p>Color: ${item.producto.color}</p>
                    <p>Talle: ${item.producto.tamano}</p>
                    <p>Precio: $${item.producto.precio}</p>
                    <p>Cantidad: ${item.cantidad}</p>
                    <p>Subtotal: $${item.producto.precio * item.cantidad}</p>

                    <button class="btn btn-danger btn-quitar"
                        data-id="${item.producto.id}">
                        Quitar
                    </button>
                </div>
            </div>
        `
    }

    container.innerHTML += `
        <h4 class="total-carrito">Total: $${total}</h4>

        <button class="btn btn-vaciar">
            Vaciar carrito
        </button>
        <button class="btn btn-confirmar">
            Confirmar Compra
        </button>
    `
}

// EVENTOS DEL CARRITO

let container = document.querySelector(".container_carrito")

container.addEventListener("click", (e) => {

    if (e.target.classList.contains("btn-quitar")) {

        let id = Number(e.target.dataset.id)

        arrayCarrito = arrayCarrito.filter(item =>
            item.producto.id !== id
        )

        localStorage.setItem("carrito", JSON.stringify(arrayCarrito))

        actualizarContador()
        verDetalleCarrito()
    }

    if (e.target.classList.contains("btn-vaciar")) {

        arrayCarrito = []

        localStorage.removeItem("carrito")

        actualizarContador()
        verDetalleCarrito()
    }
})

// ACTUALIZAR CONTADOR

function actualizarContador() {

    let cant = 0

    for (let item of arrayCarrito) {
        cant += item.cantidad
    }

    localStorage.setItem("contador_carrito", JSON.stringify(cant))
}

// MOSTRAR CARRITO AL ENTRAR

verDetalleCarrito()

container.addEventListener("click", (e) => {
    let boton = e.target.closest(".btn-confirmar")

       Swal.fire({
                title: "Confirmación!",
                text: "Se ha confirmado la compra en breve recibira el pedido #150355",
                icon: "success"
            })
    
})