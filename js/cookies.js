// Array de productos de galletas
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
