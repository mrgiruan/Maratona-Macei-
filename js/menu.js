// Abre e fecha o menu no celular
var botaoMenu = document.getElementById("menu-toggle");
var menu = document.getElementById("menu-principal");

botaoMenu.onclick = function () {
  menu.classList.toggle("aberto");
};
