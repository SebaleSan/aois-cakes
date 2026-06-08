document.addEventListener("DOMContentLoaded", function () {

  const formRecuperar          = document.getElementById("formRecuperar");
  const inputCorreo            = document.getElementById("correo");
  const inputNuevoPassword     = document.getElementById("nuevoPassword");
  const inputConfirmarPassword = document.getElementById("confirmarPassword");

  formRecuperar.addEventListener("submit", function (event) {
    event.preventDefault();

    const correo            = inputCorreo.value.trim().toLowerCase();
    const nuevoPassword     = inputNuevoPassword.value;
    const confirmarPassword = inputConfirmarPassword.value;

    let formularioValido = true;

    // Validar correo
    if (correo === "") {
      marcarInvalidoConMensaje(inputCorreo, "errorCorreo", "Debes ingresar tu correo.");
      formularioValido = false;
    } else if (!validarCorreo(correo)) {
      marcarInvalidoConMensaje(inputCorreo, "errorCorreo", "Ingresa un correo válido.");
      formularioValido = false;
    } else {
      marcarValidoConMensaje(inputCorreo, "errorCorreo");
    }

    // Validar nueva contraseña
    if (nuevoPassword === "") {
      marcarInvalidoConMensaje(inputNuevoPassword, "errorNuevoPassword", "La nueva contraseña es obligatoria.");
      formularioValido = false;
    } else if (!validarPassword(nuevoPassword)) {
      marcarInvalidoConMensaje(
        inputNuevoPassword,
        "errorNuevoPassword",
        "Debe tener 6-18 caracteres, una mayúscula, un número y un carácter especial."
      );
      formularioValido = false;
    } else {
      marcarValidoConMensaje(inputNuevoPassword, "errorNuevoPassword");
    }

    // Validar confirmación
    if (confirmarPassword === "") {
      marcarInvalidoConMensaje(inputConfirmarPassword, "errorConfirmar", "Debes confirmar la contraseña.");
      formularioValido = false;
    } else if (nuevoPassword !== confirmarPassword) {
      marcarInvalidoConMensaje(inputConfirmarPassword, "errorConfirmar", "Las contraseñas no coinciden.");
      formularioValido = false;
    } else {
      marcarValidoConMensaje(inputConfirmarPassword, "errorConfirmar");
    }

    if (!formularioValido) return;

    const usuarios      = obtenerUsuarios();
    const indiceUsuario = usuarios.findIndex(u => u.correo === correo);

    if (indiceUsuario === -1) {
      marcarInvalidoConMensaje(inputCorreo, "errorCorreo", "No existe un usuario con este correo.");
      return;
    }

    usuarios[indiceUsuario].password = nuevoPassword;
    guardarUsuarios(usuarios);

    alert("Contraseña actualizada correctamente. Ahora puedes iniciar sesión.");
    window.location.href = "login.html";
  });
});