// Array de productos tradicionales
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
    categoria: "tradicional"
  },
  {
    id: 2,
    nombre: "Lemon Pie",
    imagen: "../img/tradicional/lemonPie.jpg",
    descripcion: "Base crumble, crema de limon, y cobertura de merengue italiano",
    precio: 14600,
    cantidad: "1 ud.",
    descuento: "Con descuento 10%",
    detalles: "Lemon pie entero de 27cms",
    categoria: "tradicional"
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
    categoria: "tradicional"
  }
];

// Función para renderizar los productos en el DOM
function renderizarProductos() {
  const container = document.getElementById('products-container');
  container.innerHTML = ''; // Limpiar contenedor

  productos.forEach(producto => {
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-md-6 col-lg-4';
    
    const card = document.createElement('div');
    card.className = 'card h-100 shadow-sm cursor-pointer producto-card';
    card.style.cursor = 'pointer';
    card.dataset.productId = producto.id;
    
    card.innerHTML = `
    <div class="card">
      <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}" style="height: 200px; object-fit: cover;">
      <span class="badge bg-primary position-absolute top-0 start-0 m-2">Disponible express</span>
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${producto.nombre}</h5>
        <p class="card-text text-truncate">${producto.descripcion}</p>
        <p class="text-muted small mb-2">${producto.cantidad}</p>
        <p class="fs-5 fw-bold text-primary mt-auto">$${producto.precio.toLocaleString('es-CL')}</p>
        <p class="badge bg-success mb-2">${producto.descuento}</p>
        <button class="btn btn-primary w-100 mt-2" onclick="agregarAlCarro(${producto.id});">Agregar al carro</button>
      </div>
    </div>
    `;
    
    // Agregar event listener para mostrar detalles
    card.addEventListener('click', () => {
      mostrarDetalleProducto(producto);
    });
    
    col.appendChild(card);
    container.appendChild(col);
  });
}

// Función para mostrar detalles del producto
function mostrarDetalleProducto(producto) {
  // Guardar el producto en sessionStorage
  sessionStorage.setItem('productoActual', JSON.stringify(producto));
  
  // Navegar a la página de detalles
  window.location.href = 'detalle-producto.html';
}

// Función para agregar un nuevo producto (puedes llamarla desde la consola o desde otra parte)
function agregarProducto(nuevoProducto) {
  productos.push(nuevoProducto);
  renderizarProductos();
}

// Renderizar productos al cargar la página
document.addEventListener('DOMContentLoaded', renderizarProductos);
