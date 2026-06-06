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




//funcion para manejar menu
function actualizarMenu() {
  const menu = document.getElementById("menuNavegacion");

  // Si una página no tiene menú, no hacemos nada.
  if (!menu) return;

  const sesion = obtenerSesion();

  // Menú para usuarios sin sesión activa.
  if (!sesion || !sesion.logueado) {
    menu.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="index.html">Inicio</a></li>
      <li class="nav-item"><a class="nav-link" href="login.html">Iniciar sesión</a></li>
      <li class="nav-item"><a class="nav-link" href="registro.html">Registrarse</a></li>
    `;
    return;
  }

  // Menú para usuario administrador.
  if (sesion.rol === "admin") {
    menu.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="index.html">Inicio</a></li>
      <li class="nav-item"><a class="nav-link" href="admin.html">Panel Admin</a></li>
      <li class="nav-item"><button class="btn btn-outline-light btn-sm ms-lg-2" onclick="cerrarSesion()">Cerrar sesión</button></li>
    `;
    return;
  }

  // Menú para usuario con rol consulta.
  menu.innerHTML = `
    <li class="nav-item"><a class="nav-link" href="index.html">Inicio</a></li>
    <li class="nav-item"><a class="nav-link" href="consulta.html">Mis consultas</a></li>
    <li class="nav-item"><button class="btn btn-outline-light btn-sm ms-lg-2" onclick="cerrarSesion()">Cerrar sesión</button></li>
  `;
}

document.addEventListener("DOMContentLoaded", function () {
  inicializarMiniApp();
  actualizarMenu();
});





