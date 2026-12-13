// Validação do formulário de inscrição
// Regras: campos obrigatórios, idade mínima da distância, IMC entre 17 e 35 e aceite do termo
var form = document.getElementById("form-inscricao");
var resumo = document.getElementById("form-resumo");
var sucesso = document.getElementById("form-sucesso");
var IMC_MIN = 17;
var IMC_MAX = 35;
var DATA_PROVA = new Date("2027-08-08T00:00:00-03:00");

var campos = ["nome", "nascimento", "endereco", "mae", "pai", "peso", "altura", "distancia"];
var rotulos = {
  nome: "Nome",
  nascimento: "Data de nascimento",
  endereco: "Endereço",
  mae: "Nome da mãe",
  pai: "Nome do pai",
  peso: "Peso",
  altura: "Altura",
  distancia: "Distância"
};

function pegar(id) {
  return document.getElementById(id);
}

// ---- Controle de inscrições repetidas (guardadas no navegador com localStorage)
var inscricoesMemoria = [];

function lerInscricoes() {
  try {
    var texto = localStorage.getItem("inscricoes");
    if (texto) {
      return JSON.parse(texto);
    }
    return [];
  } catch (erro) {
    return inscricoesMemoria;
  }
}

function salvarInscricoes(lista) {
  inscricoesMemoria = lista;
  try {
    localStorage.setItem("inscricoes", JSON.stringify(lista));
  } catch (erro) {
    // sem localStorage: vale só até fechar a página
  }
}

// a pessoa é identificada pelo nome + data de nascimento
function chavePessoa() {
  return pegar("nome").value.trim().toLowerCase() + "|" + pegar("nascimento").value;
}

function atualizarTotal() {
  pegar("total-inscricoes").textContent = lerInscricoes().length;
}

// IMC = peso / (altura em metros)²
function calcularIMC() {
  var peso = parseFloat(pegar("peso").value);
  var alturaM = parseFloat(pegar("altura").value) / 100;
  if (!(peso > 0) || !(alturaM > 0)) {
    return null;
  }
  return peso / (alturaM * alturaM);
}

function atualizarIMC() {
  var imc = calcularIMC();
  if (imc === null) {
    pegar("imc").value = "";
  } else {
    pegar("imc").value = imc.toFixed(1).replace(".", ",");
  }
  return imc;
}

// mostra ou limpa a mensagem de erro de um campo
function marcar(id, mensagem) {
  var caixa = pegar(id).parentNode;
  if (mensagem) {
    caixa.classList.add("invalido");
  } else {
    caixa.classList.remove("invalido");
  }
  pegar("erro-" + id).textContent = mensagem;
}

function idadeNaProva(nascimento) {
  var n = new Date(nascimento + "T00:00:00-03:00");
  var idade = DATA_PROVA.getFullYear() - n.getFullYear();
  var mes = DATA_PROVA.getMonth() - n.getMonth();
  if (mes < 0 || (mes === 0 && DATA_PROVA.getDate() < n.getDate())) {
    idade = idade - 1;
  }
  return idade;
}

function validar() {
  var erros = [];

  // 1) campos obrigatórios
  for (var i = 0; i < campos.length; i++) {
    var id = campos[i];
    if (pegar(id).value.trim() === "") {
      marcar(id, "Campo obrigatório.");
      erros.push("Preencha: " + rotulos[id] + ".");
    } else {
      marcar(id, "");
    }
  }

  // 2) data de nascimento
  var nasc = pegar("nascimento").value;
  if (nasc !== "") {
    if (new Date(nasc) > new Date() || new Date(nasc).getFullYear() < 1900) {
      marcar("nascimento", "Informe uma data válida.");
      erros.push("Data de nascimento inválida.");
    }
  }

  // 3) peso e altura em faixas possíveis
  var peso = parseFloat(pegar("peso").value);
  if (pegar("peso").value.trim() !== "" && !(peso >= 20 && peso <= 300)) {
    marcar("peso", "Informe o peso em kg, entre 20 e 300.");
    erros.push("Peso inválido (use kg, entre 20 e 300).");
  }
  var altura = parseFloat(pegar("altura").value);
  if (pegar("altura").value.trim() !== "" && !(altura >= 100 && altura <= 250)) {
    marcar("altura", "Informe a altura em centímetros (ex.: 175).");
    erros.push("Altura inválida (use centímetros, entre 100 e 250).");
  }

  // 4) idade mínima da distância escolhida
  var select = pegar("distancia");
  var opcao = select.options[select.selectedIndex];
  if (nasc !== "" && select.value !== "" && pegar("erro-nascimento").textContent === "") {
    var minima = parseInt(opcao.getAttribute("data-idade"));
    if (idadeNaProva(nasc) < minima) {
      var msg = "Para os " + select.value + " km a idade mínima é de " + minima + " anos.";
      marcar("nascimento", msg);
      erros.push(msg);
    }
  }

  // 5) IMC entre 17 e 35
  var imc = atualizarIMC();
  marcar("imc", "");
  var pesoOk = pegar("erro-peso").textContent === "";
  var alturaOk = pegar("erro-altura").textContent === "";
  if (imc !== null && pesoOk && alturaOk && (imc < IMC_MIN || imc > IMC_MAX)) {
    var msgImc = "IMC " + imc.toFixed(1).replace(".", ",") + " fora da faixa permitida (" + IMC_MIN + " a " + IMC_MAX + ").";
    marcar("imc", msgImc);
    erros.push(msgImc + " Não é possível enviar a inscrição.");
  }

  // 6) cada pessoa só pode se inscrever uma vez (em qualquer prova)
  if (pegar("nome").value.trim() !== "" && nasc !== "") {
    var lista = lerInscricoes();
    for (var j = 0; j < lista.length; j++) {
      if (lista[j].chave === chavePessoa()) {
        var jaTem = "Já existe uma inscrição de " + pegar("nome").value.trim() + " (prova de " + lista[j].distancia + " km). Cada pessoa pode se inscrever apenas uma vez.";
        marcar("nome", jaTem);
        erros.push(jaTem);
        break;
      }
    }
  }

  // 7) aceite do termo
  pegar("erro-termo").textContent = "";
  if (pegar("termo").checked === false) {
    pegar("erro-termo").textContent = "É necessário aceitar o Termo de Responsabilidade.";
    erros.push("Aceite o Termo de Responsabilidade.");
  }

  return erros;
}

// o IMC aparece enquanto a pessoa digita
// botão usado nos testes: apaga as inscrições guardadas neste navegador
pegar("limpar-inscricoes").onclick = function () {
  salvarInscricoes([]);
  atualizarTotal();
  resumo.hidden = true;
  sucesso.hidden = true;
};
atualizarTotal();

pegar("peso").oninput = atualizarIMC;
pegar("altura").oninput = atualizarIMC;

form.onsubmit = function (e) {
  e.preventDefault();
  sucesso.hidden = true;
  var erros = validar();

  if (erros.length > 0) {
    var lista = "Corrija os itens abaixo:<ul>";
    for (var i = 0; i < erros.length; i++) {
      lista = lista + "<li>" + erros[i] + "</li>";
    }
    resumo.innerHTML = lista + "</ul>";
    resumo.hidden = false;
    resumo.scrollIntoView();
    return;
  }

  // guarda a inscrição para impedir repetições
  var inscricoes = lerInscricoes();
  inscricoes.push({ chave: chavePessoa(), distancia: pegar("distancia").value });
  salvarInscricoes(inscricoes);
  atualizarTotal();

  resumo.hidden = true;
  sucesso.hidden = false;
  sucesso.textContent = "Inscrição enviada com sucesso, " + pegar("nome").value.trim().split(" ")[0] + "! Nos vemos na orla de Maceió.";
  form.reset();
  pegar("imc").value = "";
};
