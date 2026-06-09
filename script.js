const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");

/* Mobile Menu Toggle */

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");
});