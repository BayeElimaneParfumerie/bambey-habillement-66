
// MENU POUR TELEPHONE

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const menuOuvert = navbar.classList.contains("active");

    menuToggle.textContent = menuOuvert ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", menuOuvert);

});


// FERMER LE MENU APRES UN CLIC

const liensMenu = document.querySelectorAll(".navbar a");

liensMenu.forEach(function (lien) {

    lien.addEventListener("click", function () {

        navbar.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ANNEE AUTOMATIQUE DANS LE FOOTER

document.getElementById("year").textContent =
    new Date().getFullYear();

