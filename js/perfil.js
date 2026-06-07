function cargarPerfil() {
  const sesion = obtenerSesion();
  if (!sesion || !sesion.logueado) {
    alert("Debes iniciar sesión");
    window.location.href = "login.html";
    return;
  }

  const usuarios = obtenerUsuarios();
  const perfil = usuarios.find(u => u.usuario === sesion.usuario);

  if (perfil) {
    document.getElementById("nombre").value = perfil.nombre;
    document.getElementById("correo").value = perfil.correo;
    document.getElementById("usuario").value = perfil.usuario;
    document.getElementById("direccion").value = perfil.direccion;

  }
}

function actualizarPerfil() {
  const sesion = obtenerSesion();
  if (!sesion) return;

  let usuarios = obtenerUsuarios();
  const index = usuarios.findIndex(u => u.usuario === sesion.usuario);

  if (index !== -1) {
    usuarios[index].nombre = document.getElementById("nombre").value;
    usuarios[index].correo = document.getElementById("correo").value;
    usuarios[index].direccion = document.getElementById("direccion").value;


    guardarUsuarios(usuarios);

    // Actualizar sesión también
    guardarSesion(usuarios[index]);

    alert("Perfil actualizado correctamente");
  }
}

document.addEventListener("DOMContentLoaded", cargarPerfil);
