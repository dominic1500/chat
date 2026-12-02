const mensaje = document.getElementById("mensaje");
const controlActivo = sessionStorage.getItem("usuarioActivo");

if (controlActivo && mensaje) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const usuarioActivo = usuarios.find(usuario => usuario.control === controlActivo);

    if (usuarioActivo) {
        mensaje.textContent = "Bienvenido " + usuarioActivo.nombre + " " + usuarioActivo.apellido + " de "  +usuarioActivo.especialidad + " del turno " + usuarioActivo.turno;
    }
}
;

const botones = document.querySelectorAll(".btn-registrar");
const lista = document.getElementById("lista-libros");
const btnComprar = document.getElementById("btn-comprar");
const totalTexto = document.getElementById("total");

botones.forEach(function (boton) {
    boton.addEventListener("click", function (evento) {
        evento.preventDefault(); 

        const tarjeta = boton.closest(".card");
        const nombre = tarjeta.querySelector(".card-title").textContent;
        const textoPrecio = tarjeta.querySelector(".card-text").textContent;
        const precio = parseInt(textoPrecio.replace(/[^0-9]/g, "")) || 0;

        // REGLA: Solo 1 libro máximo
        if (lista.children.length >= 1) {
            alert("solo puedes comprar un libro maximo");
            return;
        }

        const yaExiste = Array.from(lista.children).some(function (li) {
            return li.querySelector(".nombre-libro").textContent.includes(nombre);
        });
        if (yaExiste) {
            alert("Ese libro ya está en tu lista,");
            return;
        }

        const li = document.createElement("li");
        li.classList.add("item-libro");
        li.dataset.precio = precio;

        const span = document.createElement("span");
        span.classList.add("nombre-libro");
        span.textContent = nombre + " - $" + precio;

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.classList.add("btn-eliminar");
        btnEliminar.type = "button";

        btnEliminar.addEventListener("click", function() {
            li.remove();
            actualizarTotal();
        });

        li.appendChild(span);
        li.appendChild(btnEliminar);
        lista.appendChild(li);

        actualizarTotal();
    });
});

function actualizarTotal() {
    let total = 0;
    lista.querySelectorAll("li").forEach(function(li) {
        total += parseInt(li.dataset.precio) || 0;
    });
    if (totalTexto) {
        totalTexto.textContent = "Total: $" + total + " pesos mexicanos";
    }
    return total;
}


if (btnComprar) {
    btnComprar.addEventListener("click", function() {
        if (lista.children.length === 0) {
            alert("Tu lista está vacía. Agrega un libro primero.");
            return;
        }

        // Por si acaso, también lo bloquea al comprar
        if (lista.children.length > 1) {
            alert("solo puedes comprar un libro maximo");
            return;
        }

        const total = actualizarTotal();
        const nombres = Array.from(lista.querySelectorAll(".nombre-libro")).map(function(s) { return s.textContent; }).join("\n");

        const confirmar = confirm("Vas a comprar:\n\n" + nombres + "\n\nTotal: $" + total + "\n\n¿Confirmas tu compra?");

        if (confirmar) {
            alert("¡Compra realizada! Gracias por tu compra. Total pagado: $" + total);
            lista.innerHTML = "";
            actualizarTotal();
        }
    });
}