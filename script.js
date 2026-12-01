const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("navMenu");
menuBtn.addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => menu.classList.remove("open")));
