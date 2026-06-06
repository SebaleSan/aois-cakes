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
    <li class="nav-item"><a class="nav-link" href="index.html">Inicio</a></li>
    <li class="nav-item"><a class="nav-link" href="perfil.html">Mi perfil</a></li>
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










