const productos = [
  {
    id: 1,
    nombre: "Galletas New York Oreo",
    imagen: "../img/galletas/1000045912-copia.jpg",
    descripcion: "Galletas New York de 100grms. Con trozos de galleta Oreo.",
    precio: 2900,
    cantidad: "1 ud.",
    descuento: "Compra desde 12 ud. 15% desc",
    detalles: "Galleta suave y esponjosa con generosos trozos de Oreo",
    categoria: "cookies"
  },
  {
    id: 2,
    nombre: "Galletas Variadas",
    imagen: "../img/galletas/1000248584 - copia.jpg",
    descripcion: "Pack de 25 galletas día de la madre",
    precio: 16000,
    cantidad: "1 caja",
    descuento: "Fuera de temporada",
    detalles: "Surtido variado de galletas gourmet con diferentes sabores y texturas",
    categoria: "cookies"
  },
  {
    id: 3,
    nombre: "Galletas Personalizadas",
    imagen: "../img/galletas/1000250908 - copia.jpg",
    descripcion: "Galletas con temática Jojo's.",
    precio: 3000,
    cantidad: "1 ud.",
    descuento: "Disponibles hasta el 12 de junio",
    detalles: "Galleta decorada con diseño personalizado de Jojo's",
    categoria: "cookies"
  }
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
