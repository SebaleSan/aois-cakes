document.addEventListener("DOMContentLoaded", function () {

  const sesion = protegerPagina(["admin"]);

  if (!sesion) return;

  document.getElementById("mensajeAdmin").textContent =
    `Desde aqui podras administrar productos, compras y tus clientes.`;

  mostrarUsuarios();
  mostrarConsultasAdmin();
});


function mostrarUsuarios() {
  const tabla = document.getElementById("tablaUsuarios");
  const usuarios = obtenerUsuarios();

  tabla.innerHTML = usuarios.map(usuario => `
    <tr>
      <td>${usuario.nombre}</td>
      <td>${usuario.correo}</td>
      <td>
        <span class="badge ${usuario.rol === "admin" ? "bg-dark" : "bg-success"}">
          ${usuario.rol}
        </span>
      </td>
    </tr>
  `).join("");
}

//ver carros de compra
function verTodosLosCarritos() {
  let carritos = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith("carrito_")) {
      carritos[key] = JSON.parse(localStorage.getItem(key));
    }
  }
  return carritos;
}




function mostrarCarritosAdmin() {
  let html = "";

  // Recorremos todas las claves de localStorage
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    // Solo tomamos las que empiezan con "carrito_"
    if (key.startsWith("carrito_")) {
      const usuario = key.replace("carrito_", "");
      const carrito = JSON.parse(localStorage.getItem(key)) || [];

      html += `
        <h4 class="mt-4">Carrito de ${usuario}</h4>
        <table class="table table-bordered">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
            </tr>
          </thead>
          <tbody>
      `;

      if (carrito.length === 0) {
        html += `<tr><td colspan="3">Carrito vacío</td></tr>`;
      } else {
        carrito.forEach(p => {
          html += `
            <tr>
              <td>${p.nombre}</td>
              <td>$${p.precio}</td>
              <td>${p.cantidad || 1}</td>
            </tr>
          `;
        });
      }

      html += `</tbody></table>`;
    }
  }

  document.getElementById("carritosContainer").innerHTML = html || "<p>No hay carritos registrados.</p>";
}

document.addEventListener("DOMContentLoaded", mostrarCarritosAdmin);

