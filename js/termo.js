// Confirmação do termo: nome preenchido e caixa marcada
var formTermo = document.getElementById("form-termo");
var erroTermo = document.getElementById("termo-erro");
var okTermo = document.getElementById("termo-ok");

formTermo.onsubmit = function (e) {
  e.preventDefault();
  var nome = document.getElementById("termo-nome").value.trim();
  var aceite = document.getElementById("termo-aceite").checked;
  erroTermo.hidden = true;
  okTermo.hidden = true;

  if (nome === "" || aceite === false) {
    erroTermo.hidden = false;
    erroTermo.textContent = "Informe seu nome e marque o aceite do termo.";
    return;
  }
  okTermo.hidden = false;
  okTermo.textContent = "Obrigado, " + nome + "! Seu aceite foi registrado.";
};
