    document.addEventListener("DOMContentLoaded", function () {
    const navbarCollapse = document.getElementById("navbarNav");
    const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });

    // Cerrar al hacer click fuera del menú
    document.addEventListener("click", function (event) {
      if (!navbarCollapse.contains(event.target) && !event.target.closest(".navbar-toggler")) {
        if (navbarCollapse.classList.contains("show")) {
          bsCollapse.hide();
        }
      }
    });

    // Cerrar al hacer scroll
    window.addEventListener("scroll", function () {
      if (navbarCollapse.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });






//COMPORTAMIENTO NAVBAR

        
        const topBar = document.querySelector('.top-bar-content');
        const menuSection = document.querySelector('#menu');

        window.addEventListener('scroll', () => {
          
            const menuPosition = menuSection.offsetTop;
          
            const scrollPosition = window.scrollY;

           
            if (scrollPosition > 200) {
                topBar.classList.add('scrolled');
            } else {
                topBar.classList.remove('scrolled');
            }
        });

