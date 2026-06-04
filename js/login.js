// Manejar envío del formulario de login
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  // Validar credenciales
  const user = validarCredenciales(username, password);

  if (user) {
    mostrarToast("Login exitoso como " + user.role, "success");

    // Guardar datos en localStorage
    localStorage.setItem("role", user.role);
    localStorage.setItem("username", user.username);

    // Redirigir después de 1 segundo
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } else {
    mostrarToast("Usuario o contraseña incorrectos", "error");
  }
});


