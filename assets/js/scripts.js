document.addEventListener("DOMContentLoaded", function () {

    /* ================= MENU HAMBURGUESA ================= */

    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav");

    if (toggle && nav) {

        toggle.addEventListener("click", function () {
            nav.classList.toggle("active");
        });

        // Cerrar menú al hacer click en un enlace (opcional pero recomendado)
        const enlaces = nav.querySelectorAll("a");
        enlaces.forEach(enlace => {
            enlace.addEventListener("click", function () {
                nav.classList.remove("active");
            });
        });
    }


    /* ================= POPUP PRODUCTO SELECCIONADO ================= */

    const botones = document.querySelectorAll(".btn-comprar");
    const popup = document.getElementById("popup");

    if (botones.length > 0 && popup) {

        botones.forEach(boton => {
            boton.addEventListener("click", function () {

                popup.classList.add("show");

                setTimeout(() => {
                    popup.classList.remove("show");
                }, 2500);

            });
        });
    }

});