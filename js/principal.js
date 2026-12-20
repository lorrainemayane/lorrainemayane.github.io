document.querySelector("#ano").textContent = new Date().getFullYear();

// Anima elementos quando entram na área visível da tela.
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada, indice) => {
    if (entrada.isIntersecting) {
      entrada.target.style.transitionDelay = `${Math.min(indice % 4, 3) * 90}ms`;
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".aparecer").forEach(elemento => observador.observe(elemento));

// Efeito decorativo do cursor apenas em dispositivos com mouse.
if (window.matchMedia("(pointer:fine)").matches) {
  const orb = document.querySelector(".cursor-orb");
  window.addEventListener("pointermove", evento => {
    if (orb) {
      orb.style.left = `${evento.clientX}px`;
      orb.style.top = `${evento.clientY}px`;
    }
  });
}
