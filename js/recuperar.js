document.addEventListener("DOMContentLoaded", function () {
 
  const formRecuperar = document.getElementById("formRecuperar");

  formRecuperar.addEventListener("submit", function (event) {
   
    event.preventDefault();

    
    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const nuevoPassword = document.getElementById("nuevoPassword").value;
    const confirmarPassword = document.getElementById("confirmarPassword").value;

   
    let formularioValido = true;

    if (!validarCampoTexto(correo)) {
      marcarInvalido("correo", "errorCorreo", "Debes ingresar el correo registrado.");
      formularioValido = false;
    } else if (!esCorreoValido(correo)) {
      marcarInvalido("correo", "errorCorreo", "Ingresa un correo válido.");
      formularioValido = false;
    } else {
      marcarValido("correo", "errorCorreo");
    }

    if (!validarCampoTexto(nuevoPassword)) {
      marcarInvalido("nuevoPassword", "errorNuevoPassword", "La nueva contraseña es obligatoria.");
      formularioValido = false;
    } else if (!validarPassword(nuevoPassword)) {
     
      marcarInvalido(
        "nuevoPassword",
        "errorNuevoPassword",
        "Debe tener 6-18 caracteres, mayúscula, minúscula, número y carácter especial."
      );
      formularioValido = false;
    } else {
      marcarValido("nuevoPassword", "errorNuevoPassword");
    }

 
    if (!validarCampoTexto(confirmarPassword)) {
      marcarInvalido("confirmarPassword", "errorConfirmar", "Debes confirmar la nueva contraseña.");
      formularioValido = false;
    } else if (nuevoPassword !== confirmarPassword) {
      marcarInvalido("confirmarPassword", "errorConfirmar", "Las contraseñas no coinciden.");
      formularioValido = false;
    } else {
      marcarValido("confirmarPassword", "errorConfirmar");
    }

    
    if (!formularioValido) {
      return;
    }

    
    const usuarios = obtenerUsuarios();

   
    const indiceUsuario = usuarios.findIndex(u => u.correo === correo);

   
    if (indiceUsuario === -1) {
      marcarInvalido("correo", "errorCorreo", "No existe un usuario registrado con este correo.");
      return;
    }

   
    usuarios[indiceUsuario].password = nuevoPassword;

    guardarUsuarios(usuarios);

    alert("Contraseña actualizada correctamente. Ahora puedes iniciar sesión.");

   
    window.location.href = "login.html";
  });
});