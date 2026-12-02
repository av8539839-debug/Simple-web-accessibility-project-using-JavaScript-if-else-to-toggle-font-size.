const botaoFonte = document.getElementById("botao-fonte");
const texto = document.getElementById("texto");

let fonteGrande = false;

botaoFonte.addEventListener("click", function () {
  if (fonteGrande === false) {
    texto.classList.add("fonte-grande");
    botaoFonte.textContent = "Diminuir fonte";
    fonteGrande = true;
  } else {
    texto.classList.remove("fonte-grande");
    botaoFonte.textContent = "Aumentar fonte";
    fonteGrande = false;
  }
});

  



