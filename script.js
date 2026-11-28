const nav = document.getElementById("nav");
const btn = document.getElementById("btn-menu");

function setMenu(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector("i").className = open ? "fa fa-times" : "fa fa-bars";
}

btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));