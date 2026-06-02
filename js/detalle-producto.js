// Función para mostrar los detalles del producto
function cargarDetalleProducto() {
  const detalleContainer = document.getElementById('detalle-container');
  
  // Obtener el producto del sessionStorage
  const productoJSON = sessionStorage.getItem('productoActual');
  
  if (!productoJSON) {
    detalleContainer.innerHTML = `
      <div class="alert alert-warning" role="alert">
        No se encontró información del producto. <a href="tortas.html">Volver a tortas</a>
      </div>
    `;
    return;
  }
  
  const producto = JSON.parse(productoJSON);
  
  // Crear el HTML con los detalles del producto
  const html = `
    <div class="col-md-6 mb-4">
      <img src="${producto.imagen}" class="img-fluid rounded" alt="${producto.nombre}">
    </div>
    
    <div class="col-md-6">
      <h1 class="display-5 mb-4">${producto.nombre}</h1>
      
      <div class="mb-4">
        <p class="fs-5 text-muted mb-2">
          <strong>Para:</strong> ${producto.personas} personas
        </p>
        <p class="fs-5 text-muted mb-2">
          <strong>Sabor:</strong> ${producto.sabor}
        </p>
        <p class="fs-5 text-muted">
          <strong>Detalles:</strong> ${producto.detalles}
        </p>
      </div>
      
      <div class="mb-4">
        <h2 class="display-6 text-primary mb-3">$${producto.precio.toLocaleString('es-CL')}</h2>
      </div>
      
      <div class="card bg-light p-4 mb-4">
        <h5 class="card-title mb-3">Descripción del Producto</h5>
        <p class="card-text">${producto.descripcion}</p>
      </div>
      
      <div class="d-grid gap-2">
        <button class="btn btn-primary btn-lg mb-2" onclick="agregarAlCarro(${producto.id})">
          Agregar al Carro
        </button>
        ${producto.categoria === 'tortas' ? `<button class="btn btn-outline-secondary btn-lg" onclick="contactarVenta()">
          Contactar para Realizar Pedido
        </button>` : ''}
      </div>
      
      <div class="alert alert-info mt-4" role="alert">
        <strong>Nota:</strong> Para realizar tu pedido, contáctanos por nuestras redes sociales o WhatsApp.
      </div>
    </div>
  `;
  
  detalleContainer.innerHTML = html;
}

// Función para agregar al carrito
function agregarAlCarro(productoId) {
  // Obtener carrito del localStorage
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  
  // Obtener el producto del sessionStorage
  const productoJSON = sessionStorage.getItem('productoActual');
  const producto = JSON.parse(productoJSON);
  
  // Agregar al carrito
  carrito.push(producto);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  
  // Mostrar confirmación
  const btn = event.target;
  const textoOriginal = btn.textContent;
  btn.textContent = '✓ Agregado al Carro';
  btn.disabled = true;
  btn.classList.add('btn-success');
  btn.classList.remove('btn-primary');
  
  setTimeout(() => {
    btn.textContent = textoOriginal;
    btn.disabled = false;
    btn.classList.remove('btn-success');
    btn.classList.add('btn-primary');
  }, 2000);
}


function contactarVenta() {
  const productoJSON = sessionStorage.getItem('productoActual');
  const producto = JSON.parse(productoJSON);
  
  const mensaje = `Hola, me interesa el producto: ${producto.nombre}. Quisiera más información para realizar mi pedido.`;
  const mensajeEncode = encodeURIComponent(mensaje);
  
  
  window.open(`https://wa.me/?text=${mensajeEncode}`, '_blank');
}


document.addEventListener('DOMContentLoaded', cargarDetalleProducto);
