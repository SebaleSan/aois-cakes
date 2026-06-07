// Array de productos de catering
const productos = [
  {
    id: 1,
    nombre: "Mini Lemon",
    imagen: "../img/catering/1000017786.jpg",
    descripcion: "Mini Lemon pie relleno de crema de limón, con cobertura de merengue.",
    precio: 10000,
    cantidad: "12 ud.",
    descuento: "Con descuento 10%",
    detalles: "Pie crujiente con crema de limón ácida y merengue esponjoso",
    categoria: "catering"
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
    categoria: "catering"
  },
  {
    id: 3,
    nombre: "Mini Tartaleta de Frutas",
    imagen: "../img/catering/1000051665 - copia.jpg",
    descripcion: "Mini pie con frutas de temporada, relleno con crema pastelera.",
    precio: 18670,
    cantidad: "12 ud.",
    descuento: "Con descuento 9%",
    detalles: "Tartaleta crujiente con frutas frescas y crema pastelera suave",
    categoria: "catering"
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
