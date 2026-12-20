const botaoMenu = document.querySelector(".menu-abrir");
const navegacao = document.querySelector(".navegacao");

botaoMenu?.addEventListener("click", () => {
  const aberto = navegacao.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(aberto));
  botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  botaoMenu.textContent = aberto ? "×" : "☰";
});

document.querySelectorAll(".navegacao a").forEach(link => {
  link.addEventListener("click", () => {
    navegacao.classList.remove("aberto");
    botaoMenu?.setAttribute("aria-expanded", "false");
    if (botaoMenu) {
      botaoMenu.textContent = "☰";
      botaoMenu.setAttribute("aria-label", "Abrir menu");
    }
  });
});
