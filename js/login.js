document.addEventListener("DOMContentLoaded", function () {
  const formLogin = document.getElementById("formLogin");
  const inputUserName = document.getElementById("userName");
  const inputPassword = document.getElementById("password");

  formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const userName = inputUserName.value.trim();
    const password = inputPassword.value;

    // Validar que los campos no estén vacíos
    if (!userName) {
      alert("Debes ingresar tu usuario o email.");
      return;
    }

    if (!password) {
      alert("Debes ingresar tu contraseña.");
      return;
    }

    // Obtener usuarios desde localStorage
    const usuarios = obtenerUsuarios();

    // Buscar usuario por userName o correo
    const usuarioEncontrado = usuarios.find(
      (u) =>
        (u.usuario === userName || u.correo === userName) &&
        u.password === password,
    );

    if (!usuarioEncontrado) {
      alert("Usuario o contraseña incorrectos.");
      return;
    }

    // Guardar sesión
    guardarSesion(usuarioEncontrado);

    // Redirigir según el rol
    if (usuarioEncontrado.rol === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "index.html";
    }
  });
});
