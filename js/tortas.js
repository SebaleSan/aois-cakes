const productos = [
  {
    id: 1,
    nombre: "Torta Osos",
    imagen: "../img/tortas/tortaoso - copia.jpg",
    descripcion:
      "Torta para 10 personas, diseño vintage en crema de mantequilla, bizcocho de chocolate con crema de cookie&cream, trozos de oreo y manjar.",
    precio: 55000,
    personas: 10,
    descuento: "Con descuento 10%",
    sabor: "Chocolate con crema cookie&cream",
    detalles: "Diseño vintage personalizado con ositos enamorados",
    categoria: "tortas",
  },
  {
    id: 2,
    nombre: "Torta de Bodas",
    imagen: "../img/tortas/tortabodas.jpg",
    descripcion:
      "Sabor bizcocho de amapola con crema pastelera vainilla, mermelada frambuesa y crema tipo cheesecake. Dos pisos para 40 personas.",
    precio: 120000,
    personas: 40,
    descuento: "Con descuento 10%",
    sabor: "Bizcocho de amapola con crema pastelera",
    detalles: "Dos pisos, flores naturales, diseño elegante",
    categoria: "tortas",
  },
  {
    id: 3,
    nombre: "Torta Minecraft",
    imagen: "../img/tortas/unnamed - copia.jpg",
    descripcion:
      "Torta para 15 personas de bizcocho de zanahoria con crema de bon o bon, cubierta en crema de mantequilla sabor vainilla.",
    precio: 68000,
    personas: 15,
    descuento: "Con descuento 10%",
    sabor: "Bizcocho de zanahoria con crema bon o bon",
    detalles: "Topper de galleta decorada con diseño de espada",
    categoria: "tortas",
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
