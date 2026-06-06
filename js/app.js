


//cracion de usuario admin
const ADMIN_INICIAL = {
  nombre: "Administrador del sistema",
  usuario: "admin",
  correo: "admin@aulaconsulta.cl",
  password: "Admin123*",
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


