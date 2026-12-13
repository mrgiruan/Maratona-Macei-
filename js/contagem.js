// Contagem regressiva até a largada, atualizada a cada segundo
var contagem = document.getElementById("contagem");
var mensagem = document.getElementById("cd-mensagem");
var dataEvento = new Date(contagem.getAttribute("data-evento")).getTime();
var timer;

function doisDigitos(n) {
  if (n < 10) {
    return "0" + n;
  }
  return "" + n;
}

function atualizar() {
  var agora = new Date().getTime();
  var diferenca = dataEvento - agora;

  if (diferenca <= 0) {
    contagem.style.display = "none";
    mensagem.hidden = false;
    mensagem.textContent = "A largada começou! Boa prova!";
    clearInterval(timer);
    return;
  }

  var segundosTotais = Math.floor(diferenca / 1000);
  var dias = Math.floor(segundosTotais / 86400);
  var horas = Math.floor((segundosTotais % 86400) / 3600);
  var minutos = Math.floor((segundosTotais % 3600) / 60);
  var segundos = segundosTotais % 60;

  document.getElementById("cd-dias").textContent = dias;
  document.getElementById("cd-horas").textContent = doisDigitos(horas);
  document.getElementById("cd-minutos").textContent = doisDigitos(minutos);
  document.getElementById("cd-segundos").textContent = doisDigitos(segundos);
}

atualizar();
timer = setInterval(atualizar, 1000);
