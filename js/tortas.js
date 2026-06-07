// Array de productos de tortas
const productos = [
  {
    id: 1,
    nombre: "Torta Osos",
    imagen: "../img/tortas/tortaoso - copia.jpg",
    descripcion: "Torta para 10 personas, diseño vintage en crema de mantequilla, bizcocho de chocolate con crema de cookie&cream trozos de oreo y manjar. Adornada con galleta decorada personalizada de ositos enamorados.",
    precio: 55000,
    personas: 10,
    sabor: "Chocolate con crema cookie&cream",
    detalles: "Diseño vintage personalizado con ositos enamorados",
    categoria: "tortas"
  },
  {
    id: 2,
    nombre: "Torta de Bodas",
    imagen: "/img/tortas/tortabodas.jpg",
    descripcion: "Sabor bizcocho de amapola con crema pastelera vainilla, mermelada frambuesa y crema tipo cheesecake, diseño elegante con flores naturales, dos pisos de altura para 40 personas.",
    precio: 120000,
    personas: 40,
    sabor: "Bizcocho de amapola con crema pastelera",
    detalles: "Dos pisos, flores naturales, diseño elegante",
    categoria: "tortas"
  },
  {
    id: 3,
    nombre: "Torta Minecraft",
    imagen: "../img/tortas/unnamed - copia.jpg",
    descripcion: "Torta para 15 personas de bizcocho de zanahoria con crema de bon o bon, frambuesa y vainilla, cubierta en crema de mantequilla sabor vainilla y Topper de galleta decorada diseño de espada.",
    precio: 68000,
    personas: 15,
    sabor: "Bizcocho de zanahoria con crema bon o bon",
    detalles: "Topper de galleta decorada con diseño de espada",
    categoria: "tortas"
  }
];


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

// Función para agregar un nuevo producto
function agregarProducto(nuevoProducto) {
  productos.push(nuevoProducto);
  renderizarProductos();
}

// Renderizar productos al cargar la página
document.addEventListener('DOMContentLoaded', renderizarProductos);
