
let arrayCarrito = JSON.parse(localStorage.getItem("carrito")) || []

verDetalleCarrito(arrayCarrito)


function verDetalleCarrito(arrayCarrito) {
    let container = document.querySelector(".container_carrito")

    container.innerHTML = "<h2>Detalle de Carrito</h2>"
    container.style.display = "flex"
    container.style.flexDirection = "column"
    container.style.alignItems = "center"

    if (arrayCarrito.length === 0) {
        Swal.fire({
            title: "Carrito vacío",
            text: "No tenés productos para confirmar.",
            icon: "warning"
        })
        container.innerHTML = "Tu carrito está vacío"

        let btnVolver = document.createElement("a")
        btnVolver.href = "../index.html"
        btnVolver.className = "btn btn-secondary m-2"
        btnVolver.innerHTML = "Volver"
        container.appendChild(btnVolver)

        return
    }

    let total = 0

    for (let item of arrayCarrito) {

        let card = document.createElement("div")
        card.className = "card m-2"
        card.style.width = "18rem"

        let img = document.createElement("img")
        img.src = "../" + item.producto.img
        img.className = "card-img-top"
        img.alt = item.producto.nombre

        let div = document.createElement("div")
        div.className = "card-body"

        let h5 = document.createElement("h5")
        h5.className = "card-title"

        h5.innerHTML = `${item.producto.nombre} - ${item.producto.color} Talle: ${item.producto.tamano} $ ${item.producto.precio}`

        let btnMenos = document.createElement("button")
        btnMenos.innerHTML = "-"
        btnMenos.className = "btn btn-secondary"

        let cantidad = document.createElement("span")
        cantidad.innerHTML = item.cantidad
        cantidad.className = "mx-2"

        let btnMas = document.createElement("button")
        btnMas.innerHTML = "+"
        btnMas.className = "btn btn-secondary"

        // SUMAR
        btnMas.onclick = () => {
            item.cantidad++
            cantidad.innerHTML = item.cantidad
            localStorage.setItem("carrito", JSON.stringify(arrayCarrito))
            calcularTotal()
        }

        // RESTAR
        btnMenos.onclick = () => {

            if (item.cantidad > 1) {
                item.cantidad--
                cantidad.innerHTML = item.cantidad
            } else {
                arrayCarrito = arrayCarrito.filter(producto =>
                    producto.producto.id !== item.producto.id
                )
                card.remove()
            }

            localStorage.setItem("carrito", JSON.stringify(arrayCarrito))
            calcularTotal()
        }

        total = total + item.producto.precio * item.cantidad

        div.appendChild(h5)
        div.appendChild(btnMenos)
        div.appendChild(cantidad)
        div.appendChild(btnMas)

        card.appendChild(img)
        card.appendChild(div)

        container.appendChild(card)
    }

    // MOSTRAR TOTAL
    let p = document.createElement("p")
    p.innerHTML = `Total: $ ${total}`

    function calcularTotal() {
        total = 0

        for (let item of arrayCarrito) {
            total = total + item.producto.precio * item.cantidad
        }

        p.innerHTML = `Total: $ ${total}`
    }

    let divBtnCar = document.createElement("div")

    let btn = document.createElement("button")
    btn.innerHTML = "Confirmar pedido"
    btn.className = "btn btn-primary"

    btn.onclick = () => {

        localStorage.removeItem("carrito")
        localStorage.setItem("contador_carrito", 0)
        Swal.fire({
            title: "¡Compra realizada!",
            text: "Tu pedido ha sido procesado con éxito.",
            icon: "success",
            confirmButtonText: "Aceptar"
        })

        container.className = "m-4 p-4 bg-warning rounded text-center mx-auto"
        container.style.maxWidth = "600px"
        container.style.marginTop = "100px"

        container.parentElement.className = "d-flex justify-content-center align-items-center min-vh-100"

        container.innerHTML = `
            <p class="fs-4">Tu pedido #65854 ha sido procesado con éxito. En breve recibirás noticias nuestras.</p>
            <img src="../img/emoji.avif" class="img-fluid mt-3" alt="Gracias por tu compra">
        `
    }

    let btnVaciarCar = document.createElement("button")
    btnVaciarCar.innerHTML = "Vaciar Carrito"
    btnVaciarCar.className = "btn btn-secondary m-2"

    divBtnCar.appendChild(p)
    divBtnCar.appendChild(btn)
    divBtnCar.appendChild(btnVaciarCar)

    // VACIAR CARRITO
    btnVaciarCar.onclick = () => {
        arrayCarrito = []

        localStorage.removeItem("carrito")
        localStorage.setItem("contador_carrito", 0)

        container.innerHTML = "Tu carrito está vacío"
        Swal.fire({
            title: "Carrito vacío",
            text: "Eliminaste todos los productos.",
            icon: "info"
        })

        let btnVolver = document.createElement("a")
        btnVolver.href = "../index.html"
        btnVolver.className = "btn btn-secondary m-2"
        btnVolver.innerHTML = "Volver"

        container.appendChild(btnVolver)
    }

    container.appendChild(divBtnCar)
}

console.log(arrayCarrito)
