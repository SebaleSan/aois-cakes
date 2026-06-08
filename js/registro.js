
document.addEventListener("DOMContentLoaded", function () {

  const formulario = document.getElementById("formRegistro");

 
  const inputNombre = document.getElementById("nombre");
  const inputUsuario = document.getElementById("usuario");
  const inputCorreo = document.getElementById("correo");
  const inputPassword = document.getElementById("password");
  const inputConfirmarPassword = document.getElementById("confirmarPassword");
  const inputFechaNacimiento = document.getElementById("fechaNacimiento");
  const inputDireccion = document.getElementById("direccion");
  const inputRole = "cliente";


  const alertaGeneral = document.getElementById("alertaGeneral");

 
  formulario.addEventListener("submit", function (event) {


    event.preventDefault();

   
    const nombre = inputNombre.value.trim();
    const usuario = inputUsuario.value.trim();
    const correo = inputCorreo.value.trim().toLowerCase();
    const password = inputPassword.value;
    const confirmarPassword = inputConfirmarPassword.value;
    const fechaNacimiento = inputFechaNacimiento.value;
    const direccion = inputDireccion.value.trim();

    /*
      Limpiamos los mensajes anteriores antes de validar nuevamente.
    */
    limpiarAlerta();

    /*
      Variable de control.
      Partimos asumiendo que el formulario es válido.
      Si una validación falla, cambiaremos esta variable a false.
    */
    let formularioValido = true;

    /*
      Validamos campos obligatorios.
      Dirección no se valida como obligatoria porque es opcional.
    */
    if (!validarCampoTexto(inputNombre)) formularioValido = false;
    if (!validarCampoTexto(inputUsuario)) formularioValido = false;

    /*
      Validamos correo.
    */
    if (!validarCorreo(correo)) {
      marcarInvalido(inputCorreo);
      formularioValido = false;
    } else {
      marcarValido(inputCorreo);
    }

    /*
      Validamos contraseña.
    */
    if (!validarPassword(password)) {
      marcarInvalido(inputPassword);
      formularioValido = false;
    } else {
      marcarValido(inputPassword);
    }

    /*
      Validamos confirmación de contraseña.
    */
    if (password === "" || password !== confirmarPassword) {
      marcarInvalido(inputConfirmarPassword);
      formularioValido = false;
    } else {
      marcarValido(inputConfirmarPassword);
    }

    /*
      Validamos edad mínima.
    */
    if (!validarEdadMinima(fechaNacimiento, 13)) {
      marcarInvalido(inputFechaNacimiento);
      formularioValido = false;
    } else {
      marcarValido(inputFechaNacimiento);
    }

    /*
      Si el formulario tiene errores, detenemos el proceso.
    */
    if (!formularioValido) {
      mostrarAlerta(
        "Revisa los campos marcados en rojo antes de enviar el registro.",
        "danger"
      );
      return;
    }

    /*
      Se obtienen los usuarios desde localStorage y se añade el nuevo usuario
    */

    const usuarioRegistrado = {
      nombre: nombre,
      usuario: usuario,
      correo: correo,
      password : password,
      fechaNacimiento: fechaNacimiento,
      direccion: direccion,
      fechaRegistro: new Date().toLocaleString(),
      rol: "cliente"
    };

    let users = obtenerUsuarios();

    const correoExiste = users.some(u => u.correo === correo);
    if (correoExiste) {
      marcarInvalido(inputCorreo);
      mostrarAlerta(
        "Este correo ya está registrado.",
        "danger"
      );
      return;
    }

    const usuarioExiste = users.some(u => u.usuario.toLowerCase() === usuario.toLowerCase());
    if (usuarioExiste) {
      marcarInvalido(inputUsuario);
      mostrarAlerta(
        "Este nombre de usuario ya está en uso.",
        "danger"
      );
      return;
    }


    users.push(usuarioRegistrado);
    guardarUsuarios(users);




    formulario.reset();

   
    limpiarEstadosVisuales();

    alert("Registro exitoso. Ahora puedes iniciar sesión.");

    window.location.href = "login.html";

   
  });

  /*
    Evento input:
    Permite validar en tiempo real mientras el usuario escribe.
    Esto mejora la experiencia de usuario.
  */
  inputNombre.addEventListener("input", function () {
    validarCampoTexto(inputNombre);
  });

  inputUsuario.addEventListener("input", function () {
    validarCampoTexto(inputUsuario);
  });

  inputCorreo.addEventListener("input", function () {
    if (validarCorreo(inputCorreo.value.trim())) {
      marcarValido(inputCorreo);
    } else {
      marcarInvalido(inputCorreo);
    }
  });

  inputPassword.addEventListener("input", function () {
    if (validarPassword(inputPassword.value)) {
      marcarValido(inputPassword);
    } else {
      marcarInvalido(inputPassword);
    }

    /*
     validacion cambio de password
    */
    validarCoincidenciaPassword();
  });

  inputConfirmarPassword.addEventListener("input", function () {
    validarCoincidenciaPassword();
  });

  inputFechaNacimiento.addEventListener("change", function () {
    if (validarEdadMinima(inputFechaNacimiento.value, 13)) {
      marcarValido(inputFechaNacimiento);
    } else {
      marcarInvalido(inputFechaNacimiento);
    }
  });

  /*
    Evento reset:
    Se ejecuta cuando el usuario presiona el botón Limpiar.
  */
  formulario.addEventListener("reset", function () {
    limpiarAlerta();

    /*
      Usamos setTimeout para esperar a que el navegador limpie los campos
      y luego quitamos las clases visuales.
    */
    setTimeout(function () {
      limpiarEstadosVisuales();
    }, 50);
  });


  function validarCoincidenciaPassword() {
    if (
      inputConfirmarPassword.value !== "" &&
      inputPassword.value === inputConfirmarPassword.value
    ) {
      marcarValido(inputConfirmarPassword);
      return true;
    }

    marcarInvalido(inputConfirmarPassword);
    return false;
  }

 


  /*
    FUNCIÓN: mostrarAlerta
    Muestra un mensaje general usando alertas de Bootstrap.
  */
  function mostrarAlerta(mensaje, tipo) {
    alertaGeneral.innerHTML = `
      <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
        ${mensaje}
        <button 
          type="button" 
          class="btn-close" 
          data-bs-dismiss="alert" 
          aria-label="Cerrar">
        </button>
      </div>
    `;
  }

  /*
    FUNCIÓN: limpiarAlerta
    Limpia los mensajes generales.
  */
  function limpiarAlerta() {
    alertaGeneral.innerHTML = "";
  }

  /*
    FUNCIÓN: limpiarEstadosVisuales
    Quita clases is-valid e is-invalid de todos los inputs.
  */
  function limpiarEstadosVisuales() {
    const inputs = [
      inputNombre,
      inputUsuario,
      inputCorreo,
      inputPassword,
      inputConfirmarPassword,
      inputFechaNacimiento
    ];

    inputs.forEach(function (input) {
      input.classList.remove("is-valid");
      input.classList.remove("is-invalid");
    });
  }

});
