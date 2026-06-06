document.addEventListener("DOMContentLoaded", function () {

  const sesion = protegerPagina(["admin"]);

  if (!sesion) return;

  document.getElementById("mensajeAdmin").textContent =
    `Hola, ${sesion.nombre}. Desde aqui podras administrar productos, compras y tus clientes.`;

  mostrarUsuarios();
  mostrarConsultasAdmin();
});