document.addEventListener("DOMContentLoaded", function () {
    const botao = document.getElementById("toggleDicas");
    const dicas = document.getElementById("dicas");
  
    botao.addEventListener("click", function () {
      if (dicas.classList.contains("oculto")) {
        dicas.classList.remove("oculto");
        botao.textContent = "Ocultar dicas";
      } else {
        dicas.classList.add("oculto");
        botao.textContent = "Mostrar dicas práticas";
      }
    });
  });
  