//const para sesion

const KEY_SESION = "sesion_actual"



//cracion de usuario admin
const ADMIN_INICIAL = {
  nombre: "ADMIN",
  usuario: "admin",
  correo: "admin@admin.com",
  password: "Admin_123",
  rol: "admin"
};





function inicializarMiniApp() {
  let users = obtenerUsuarios();

  const existeAdmin = users.some(user => user.correo === ADMIN_INICIAL.correo);

  if (!existeAdmin) {
    users.push(ADMIN_INICIAL);
    guardarUsuarios(users);
  }
}



//Obtener usuarios desde localStorage

function obtenerUsuarios() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function guardarUsuarios(users) {
  localStorage.setItem("users", JSON.stringify(users));
}





//Guardar sesion actual en session storage

function obtenerSesion() {
  return JSON.parse(sessionStorage.getItem(KEY_SESION));
}

function guardarSesion(usuario) {
 
  const sesion = {
    logueado: true,
    nombre: usuario.nombre,
    usuario: usuario.usuario,
    correo: usuario.correo,
    rol: usuario.rol
  };

  sessionStorage.setItem(KEY_SESION, JSON.stringify(sesion));
}

// Cierra la sesión eliminando los datos desde sessionStorage.
function cerrarSesion() {
  sessionStorage.removeItem(KEY_SESION);
  window.location.href = "login.html";
}


//
// Bloqueo de paginas segun rol
//
function protegerPagina(rolesPermitidos) {
  const sesion = obtenerSesion();

  // Si no hay sesión activa, el usuario debe iniciar sesión.
  if (!sesion || !sesion.logueado) {
    window.location.href = "login.html";
    return null;
  }

  // Si la página exige roles específicos y el usuario no los tiene, se redirige.
  if (rolesPermitidos && !rolesPermitidos.includes(sesion.rol)) {
    if (sesion.rol === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "consulta.html";
    }

    return null;
  }

  // Si pasa las validaciones, devolvemos la sesión para usar sus datos.
  return sesion;
}




//funcion para manejar menu
function actualizarMenu() {
  const menu = document.getElementById("menuNavegacion");

  // Si una página no tiene menú, no hacemos nada.
  if (!menu) return;

  const sesion = obtenerSesion();

  // Menú para usuarios sin sesión activa.
  if (!sesion || !sesion.logueado) {
    menu.innerHTML = `<li class="nav-item"><a class="nav-link" href="../index.html">Inicio</a></li>
        <li class="nav-item"><a class="nav-link" href="../#menu">Menú</a></li>
        <li class="nav-item"><a class="nav-link" href="../#contact">Contacto</a></li>
        <li class="nav-item"><a class="nav-link" href="../#about">Sobre Nosotros</a></li>
        <li class="nav-item"><a class="nav-link" href="../registro.html">Registrarse</a></li>
        <li class="nav-item"><a class="nav-link" href="../login.html">Log in</a></li>
    `;
    return;
  }

  // Menú para usuario administrador.
  if (sesion.rol === "admin") {
    menu.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="../index.html">Inicio</a></li>
      <li class="nav-item"><a class="nav-link" href="../admin.html">Panel Admin</a></li>
      <li class="nav-item"> <a class="nav-link" href="#" onclick="cerrarSesion()">Cerrar sesión</a></button></li>
    `;
    return;
  }

  // Menu para cliente.
  menu.innerHTML = `
    <li class="nav-item"><a class="nav-link" href="../carro.html">Carro</a></li>
    <li class="nav-item"><a class="nav-link" href="/index.html">Inicio</a></li>
    <li class="nav-item"><a class="nav-link" href="/perfil.html">Mi perfil</a></li>
    <li class="nav-item"><a class="nav-link" href="../#menu">Menú</a></li>
        <li class="nav-item"><a class="nav-link" href="../#contact">Contacto</a></li>
        <li class="nav-item"><a class="nav-link" href="../#about">Sobre Nosotros</a></li>

    <li class="nav-item"> <a class="nav-link" href="#" onclick="cerrarSesion()">Cerrar sesión</a></button></li>
  `;
}

document.addEventListener("DOMContentLoaded", function () {
  inicializarMiniApp();
  actualizarMenu();
});




//
// FUNCIONES CARRO DE COMPRAS
//


// Función para agregar al carrito
function agregarAlCarro(productoId) {
  // Obtener la sesión actual
  const sesion = obtenerSesion();
  if (!sesion || !sesion.logueado) {
    alert("Debes iniciar sesión para agregar productos al carrito.");
    return;
  }

  // Carrito específico por usuario
  const claveCarrito = `carrito_${sesion.usuario}`;
  let carrito = JSON.parse(localStorage.getItem(claveCarrito)) || [];

  // Obtener producto actual desde sessionStorage
  const productoJSON = sessionStorage.getItem('productoActual');
  const producto = JSON.parse(productoJSON);

  // Agregar producto al carrito
  carrito.push(producto);
  localStorage.setItem(claveCarrito, JSON.stringify(carrito));

  // Feedback visual en el botón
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

//ver carro
function verCarritoCliente() {
  const sesion = obtenerSesion();
  if (!sesion || !sesion.logueado) return [];
  return JSON.parse(localStorage.getItem(`carrito_${sesion.usuario}`)) || [];
}



function mostrarCarrito() {
  const sesion = obtenerSesion();
  if (!sesion || !sesion.logueado) {
    document.getElementById("carritoContainer").innerHTML = 
      "<p>Debes iniciar sesión para ver tu carrito.</p>";
    return;
  }

  const claveCarrito = `carrito_${sesion.usuario}`;
  const carrito = JSON.parse(localStorage.getItem(claveCarrito)) || [];

  if (carrito.length === 0) {
    document.getElementById("carritoContainer").innerHTML = 
      "<p>Tu carrito está vacío.</p>";
    return;
  }

  let html = `
    <table class="table table-striped">
      <thead>
        <tr>
          <th>Producto</th>
          <th>Precio</th>
          <th>Cantidad</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
  `;

  let total = 0;
  carrito.forEach((p, index) => {
    total += p.precio * (p.cantidad || 1);
    html += `
      <tr>
        <td>${p.nombre}</td>
        <td>$${p.precio}</td>
        <td>${p.cantidad || 1}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="eliminarDelCarrito(${index})">Eliminar</button>
        </td>
      </tr>
    `;
  });

  html += `</tbody></table>`;
  document.getElementById("carritoContainer").innerHTML = html;
  document.getElementById("totalCarrito").textContent = `Total: $${total}`;
}

function eliminarDelCarrito(index) {
  const sesion = obtenerSesion();
  const claveCarrito = `carrito_${sesion.usuario}`;
  let carrito = JSON.parse(localStorage.getItem(claveCarrito)) || [];
  carrito.splice(index, 1);
  localStorage.setItem(claveCarrito, JSON.stringify(carrito));
  mostrarCarrito();
}

function finalizarCompra() {
  alert("Compra finalizada. ¡Gracias por tu pedido!");
  const sesion = obtenerSesion();
  const claveCarrito = `carrito_${sesion.usuario}`;
  localStorage.removeItem(claveCarrito);
  mostrarCarrito();
}




document.addEventListener("DOMContentLoaded", mostrarCarrito);





