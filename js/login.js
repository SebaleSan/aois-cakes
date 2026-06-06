document.addEventListener("DOMContentLoaded", function () {
  const formLogin = document.getElementById("formLogin");

  formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const userName = document.getElementById("userName").value.trim().toLowerCase();
    const correo = document.getElementById("userName").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    let formularioValido = true;

    if (estaVacio(userName)) {
      marcarInvalido(
        "userName",
        "erroruserName",
        "Debes ingresar tu usuario o userName.",
      );
      formularioValido = false;
    } else if (!esuserNameValido(userName)) {
      marcarInvalido(
        "userName",
        "erroruserName",
        "Ingresa un usuario o userName valido.",
      );
      formularioValido = false;
    } else {
      marcarValido("userName", "erroruserName");
    }

    if (estaVacio(password)) {
      marcarInvalido(
        "password",
        "errorPassword",
        "Debes ingresar tu contraseña.",
      );
      formularioValido = false;
    } else {
      marcarValido("password", "errorPassword");
    }

    if (!formularioValido) {
      return;
    }

    const usuarios = obtenerUsuarios();

    const usuarioEncontrado = usuarios.find(
      (u) =>
        (u.correo === correo || u.userName === userName) &&
        u.password === password,
    );

    if (!usuarioEncontrado) {
      marcarInvalido(
        "userName",
        "erroruserName",
        "Usuario o contraseña incorrectos.",
      );
      marcarInvalido(
        "password",
        "errorPassword",
        "Usuario o contraseña incorrectos.",
      );
      return;
    }

    guardarSesion(usuarioEncontrado);

    if (usuarioEncontrado.rol === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "consulta.html";
    }
  });
});
