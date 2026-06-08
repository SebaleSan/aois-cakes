const productos = [
  {
    id: 1,
    nombre: "Mini Lemon",
    imagen: "../img/catering/1000017786.jpg",
    descripcion:
      "Mini Lemon pie relleno de crema de limón, con cobertura de merengue.",
    precio: 10000,
    cantidad: "12 ud.",
    descuento: "Con descuento 10%",
    detalles: "Pie crujiente con crema de limón ácida y merengue esponjoso",
    categoria: "catering",
  },
  {
    id: 2,
    nombre: "Dulces Chilenos",
    imagen: "../img/catering/1000164318 - copia.jpg",
    descripcion: "Variedad de dulces chilenos típicos.",
    precio: 14600,
    cantidad: "12 ud.",
    descuento: "Con descuento 10%",
    detalles: "Surtido de clásicos dulces chilenos de temporada",
    categoria: "catering",
  },
  {
    id: 3,
    nombre: "Mini Tartaleta de Frutas",
    imagen: "../img/catering/1000051665 - copia.jpg",
    descripcion:
      "Mini pie con frutas de temporada, relleno con crema pastelera.",
    precio: 18670,
    cantidad: "12 ud.",
    descuento: "Con descuento 9%",
    detalles: "Tartaleta crujiente con frutas frescas y crema pastelera suave",
    categoria: "catering",
  },
];

function renderizarProductos() {
  const container = document.getElementById("products-container");
  container.innerHTML = "";

  productos.forEach((producto) => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4";

    col.innerHTML = `
      <div class="card h-100 shadow-sm" style="cursor: pointer;" data-id="${producto.id}">
        <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}"
             style="height: 200px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${producto.nombre}</h5>
          <p class="card-text small text-muted">${producto.descripcion}</p>
          <p class="small mb-1">Para <strong>${producto.personas}</strong> personas</p>
          <p class="fs-5 fw-bold mt-auto mb-2">$${producto.precio.toLocaleString("es-CL")}</p>
          <p class="badge bg-success mb-2">${producto.descuento}</p>
          <button class="btn btn-primary w-100 agregar-btn">Agregar al carro</button>
        </div>
      </div>
    `;
    col.querySelector(".card").addEventListener("click", (e) => {
      if (!e.target.classList.contains("agregar-btn")) {
        mostrarDetalleProducto(producto);
      }
    });

    col.querySelector(".agregar-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      agregarAlCarro(producto); // objeto completo, no producto.id
    });

    container.appendChild(col);
  });
}

function mostrarDetalleProducto(producto) {
  sessionStorage.setItem("productoActual", JSON.stringify(producto));
  window.location.href = "detalle-producto.html";
}

document.addEventListener("DOMContentLoaded", renderizarProductos);
