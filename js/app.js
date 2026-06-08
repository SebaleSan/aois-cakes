//const para sesion

const KEY_SESION = "sesion_actual";

//cracion de usuario admin
const ADMIN_INICIAL = {
  nombre: "ADMIN",
  usuario: "admin",
  correo: "admin@admin.com",
  password: "Admin_123",
  rol: "admin",
};

function inicializarMiniApp() {
  let users = obtenerUsuarios();

  const existeAdmin = users.some(
    (user) => user.correo === ADMIN_INICIAL.correo,
  );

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
    rol: usuario.rol,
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
      window.location.href = "index.html";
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

//carga de app y comportamiento navbar
document.addEventListener("DOMContentLoaded", function () {
  inicializarMiniApp();
  actualizarMenu();

  // Cerrar navbar al hacer click fuera
  const navbarCollapse = document.getElementById("navbarNav");
  if (navbarCollapse) {
    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
      toggle: false,
    });

    document.addEventListener("click", function (event) {
      if (
        !navbarCollapse.contains(event.target) &&
        !event.target.closest(".navbar-toggler")
      ) {
        if (navbarCollapse.classList.contains("show")) {
          bsCollapse.hide();
        }
      }
    });

    window.addEventListener("scroll", function () {
      if (navbarCollapse.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  }

  // Animación de entrada
  const elementosAnimables = document.querySelectorAll(
    "header, section, .card, .catalog, footer",
  );

  elementosAnimables.forEach((el, index) => {
    el.classList.add("animar");
    el.style.animationDelay = `${index * 0.15}s`;
  });

  // Animación al hacer scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animar");
          observer.unobserve(entry.target); // solo anima una vez
        }
      });
    },
    { threshold: 0.1 },
  );

  document
    .querySelectorAll("header, section, .card, .catalog, footer")
    .forEach((el) => observer.observe(el));

  // Comportamiento scroll navbar
  const topBar = document.querySelector(".top-bar-content");
  if (topBar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 200) {
        topBar.classList.add("scrolled");
      } else {
        topBar.classList.remove("scrolled");
      }
    });
  }
});

// ============================================================
// FUNCIONES DE VALIDACIÓN
// ============================================================

function validarCampoTexto(input) {
  if (input.value.trim() === "") {
    marcarInvalido(input);
    return false;
  }
  marcarValido(input);
  return true;
}

function validarCorreo(correo) {
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patronCorreo.test(correo);
}

function validarPassword(password) {
  const tieneMayuscula = /[A-Z]/.test(password);
  const tieneNumero = /[0-9]/.test(password);
  const tieneEspecial = /[^A-Za-z0-9]/.test(password);
  const largoValido = password.length >= 6 && password.length <= 18;
  return tieneMayuscula && tieneNumero && largoValido && tieneEspecial;
}

function calcularEdad(fechaNacimiento) {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const diferenciaMes = hoy.getMonth() - nacimiento.getMonth();
  if (
    diferenciaMes < 0 ||
    (diferenciaMes === 0 && hoy.getDate() < nacimiento.getDate())
  ) {
    edad--;
  }
  return edad;
}

function validarEdadMinima(fechaNacimiento, edadMinima) {
  if (fechaNacimiento === "") {
    return false;
  }

  const fechaIngresada = new Date(fechaNacimiento);
  const hoy = new Date();

  if (fechaIngresada > hoy) {
    return false;
  }

  const edad = calcularEdad(fechaNacimiento);
  return edad >= edadMinima;
}

function marcarValido(input) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
}

function marcarInvalido(input) {
  input.classList.remove("is-valid");
  input.classList.add("is-invalid");
}

function marcarInvalidoConMensaje(input, idError, mensaje) {
  input.classList.remove("is-valid");
  input.classList.add("is-invalid");
  const errorDiv = document.getElementById(idError);
  if (errorDiv && mensaje) errorDiv.textContent = mensaje;
}

function marcarValidoConMensaje(input, idError) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
  const errorDiv = document.getElementById(idError);
  if (errorDiv) errorDiv.textContent = "";
}

//
// FUNCIONES CARRO DE COMPRAS
//

function agregarAlCarro(producto) {
  const sesion = obtenerSesion();
  if (!sesion || !sesion.logueado) {
    alert("Debes iniciar sesión para agregar productos al carrito.");
    return;
  }

  const claveCarrito = `carrito_${sesion.usuario}`;
  let carrito = JSON.parse(localStorage.getItem(claveCarrito)) || [];

  carrito.push(producto);
  localStorage.setItem(claveCarrito, JSON.stringify(carrito));

  // Feedback visual
  const btn = event.target;
  const textoOriginal = btn.textContent;
  btn.textContent = "✓ Agregado";
  btn.disabled = true;
  btn.classList.add("btn-success");
  btn.classList.remove("btn-primary");

  setTimeout(() => {
    btn.textContent = textoOriginal;
    btn.disabled = false;
    btn.classList.remove("btn-success");
    btn.classList.add("btn-primary");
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
