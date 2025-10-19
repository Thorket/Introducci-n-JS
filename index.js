let precio = 400000;

const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");

precioSpan.innerHTML = precio;

let cantidad = 0;
cantidadSpan.innerHTML = cantidad;

function actualizarTotal() {
  const total = precio * cantidad;
  totalSpan.innerHTML = total.toLocaleString("es-CL");
}

const botones = document.querySelectorAll(".card button");
const botonMas = botones[0];
const botonMenos = botones[1];

botonMas.onclick = function () {
  cantidad++;
  cantidadSpan.innerHTML = cantidad;
  actualizarTotal();
};

botonMenos.onclick = function () {
  if (cantidad > 0) {
    cantidad--;
    cantidadSpan.innerHTML = cantidad;
    actualizarTotal();
  }
};
