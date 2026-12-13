// Galeria: ao clicar na miniatura, a foto abre ampliada (lightbox)
var botoes = document.querySelectorAll("#galeria .thumb");
var lightbox = document.getElementById("lightbox");
var foto = document.getElementById("lb-img");
var titulo = document.getElementById("lb-titulo");
var descricao = document.getElementById("lb-desc");
var atual = 0;

function mostrar(n) {
  if (n < 0) {
    n = botoes.length - 1;
  }
  if (n >= botoes.length) {
    n = 0;
  }
  atual = n;
  var b = botoes[n];
  foto.src = b.getAttribute("data-full");
  foto.alt = b.getAttribute("data-titulo");
  titulo.textContent = b.getAttribute("data-titulo");
  descricao.textContent = b.getAttribute("data-desc");
  lightbox.hidden = false;
}

function fechar() {
  lightbox.hidden = true;
}

function ligarMiniatura(i) {
  botoes[i].onclick = function () {
    mostrar(i);
  };
}

for (var i = 0; i < botoes.length; i++) {
  ligarMiniatura(i);
}

document.getElementById("lb-fechar").onclick = fechar;
document.getElementById("lb-prev").onclick = function () {
  mostrar(atual - 1);
};
document.getElementById("lb-next").onclick = function () {
  mostrar(atual + 1);
};
lightbox.onclick = function (e) {
  if (e.target === lightbox) {
    fechar();
  }
};
document.onkeydown = function (e) {
  if (lightbox.hidden) {
    return;
  }
  if (e.key === "Escape") {
    fechar();
  }
  if (e.key === "ArrowLeft") {
    mostrar(atual - 1);
  }
  if (e.key === "ArrowRight") {
    mostrar(atual + 1);
  }
};
