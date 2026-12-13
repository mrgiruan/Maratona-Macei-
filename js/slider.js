// Slider com 5 posições: setas, bolinhas e troca automática
var track = document.getElementById("slider-track");
var slider = document.getElementById("slider");
var caixaBolinhas = document.getElementById("slider-dots");
var total = track.children.length;
var atual = 0;
var bolinhas = [];
var autoplay;

function irPara(n) {
  if (n < 0) {
    n = total - 1;
  }
  if (n >= total) {
    n = 0;
  }
  atual = n;
  track.style.transform = "translateX(-" + n * 100 + "%)";
  for (var i = 0; i < total; i++) {
    bolinhas[i].className = "";
  }
  bolinhas[n].className = "ativo";
}

function criarBolinha(i) {
  var b = document.createElement("button");
  b.type = "button";
  b.title = "Ir para o slide " + (i + 1);
  b.onclick = function () {
    irPara(i);
  };
  caixaBolinhas.appendChild(b);
  bolinhas.push(b);
}

for (var i = 0; i < total; i++) {
  criarBolinha(i);
}

document.getElementById("slider-prev").onclick = function () {
  irPara(atual - 1);
};
document.getElementById("slider-next").onclick = function () {
  irPara(atual + 1);
};

function iniciar() {
  autoplay = setInterval(function () {
    irPara(atual + 1);
  }, 4500);
}

slider.onmouseover = function () {
  clearInterval(autoplay);
};
slider.onmouseout = iniciar;

irPara(0);
iniciar();
