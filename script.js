// ===========================
// Função de busca / filtro
// ===========================

function filtrarCards() {

  // Procura o campo de busca
  var campoBusca = document.getElementById("campoBusca");

  // Se a página não possui busca (ex.: hub.html),
  // não faz nada.
  if (!campoBusca) {
    return;
  }

  // Texto digitado
  var textoBusca = campoBusca.value.toLowerCase();

  // Todos os cards
  var cards = document.querySelectorAll(".card");

  var visiveis = 0;

  for (var i = 0; i < cards.length; i++) {

    var nomeCard = cards[i]
      .getAttribute("data-nome")
      .toLowerCase();

    if (nomeCard.includes(textoBusca)) {

      cards[i].style.display = "flex";
      visiveis++;

    } else {

      cards[i].style.display = "none";

    }

  }

  var mensagem = document.getElementById("semResultado");

  if (mensagem) {

    mensagem.style.display =
      visiveis === 0 ? "block" : "none";

  }

}

