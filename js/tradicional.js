const productos = [
  {
    id: 1,
    nombre: "Brownie ",
    imagen: "../img/tradicional/brownie.jpg",
    descripcion: "Brownie con centro fudge, covertura de nueces tostadas.",
    precio: 2500,
    cantidad: "1 ud.",
    descuento: "Con descuento 10%",
    detalles: "Porcion de brownie individual",
    categoria: "tradicional",
  },
  {
    id: 2,
    nombre: "Lemon Pie",
    imagen: "../img/tradicional/lemonPie.jpg",
    descripcion:
      "Base crumble, crema de limon, y cobertura de merengue italiano",
    precio: 14600,
    cantidad: "1 ud.",
    descuento: "Con descuento 10%",
    detalles: "Lemon pie entero de 27cms",
    categoria: "tradicional",
  },
  {
    id: 3,
    nombre: "Empolvados",
    imagen: "../img/tradicional/empolvados-copia.jpg",
    descripcion: "Tradicional empolvado chileno relleno con manjar clasico",
    precio: 1000,
    cantidad: "1 ud.",
    descuento: "Siempre disponible",
    detalles: "Empolvados de 8cms, rellenos con 60gr de manjar",
    categoria: "tradicional",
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
