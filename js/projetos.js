/*
 * Vitrine de projetos.
 * Coloque as capturas em img/projetos/<pasta-do-projeto>/.
 * Capturas desktop: prefira 1600x1000 (16:10).
 * Capturas mobile: prefira 1080x1920 (9:16).
 */

/*
 * Vitrine de projetos.
 */

/*
 * Vitrine de projetos.
 * Coloque as capturas em img/projetos/<pasta-do-projeto>/.
 * Capturas desktop: prefira 1600x1000 (16:10).
 * Capturas mobile: prefira 1080x1920 (9:16).
 */

const projetos = [
  {
    numero: "01",
    nome: "Ação Athletica / Foco Fit Admin",
    categoria: "Gestão administrativa · SaaS",
    descricao: "Sistema SaaS de gestão de academias para administrar alunos, matrículas, planos, mensalidades e rotinas de treino, totalmente integrado ao aplicativo dos alunos.",
    tecnologias: ["Node.js", "Express", "EJS", "PostgreSQL", "Delphi FMX WebView"],
    galeria: [
      { url: "img/projetos/acao-athletica/dashboard.png", legenda: "Painel administrativo" },
      { url: "img/projetos/acao-athletica/progres.png", legenda: "Acompanhar o Progresso de alunos" },
      { url: "img/projetos/acao-athletica/alunos.png", legenda: "Gerenciamento de alunos" },
      { url: "img/projetos/acao-athletica/treinos.png", legenda: "Gerenciamento de treinos" }
    ],
    link: "https://play.google.com/store/apps/details?id=br.com.gbmsistemas.academia",
    tipoLink: "playstore"
  },
  {
    numero: "02",
    nome: "Meu Treino Pro",
    categoria: "Aplicativo mobile",
    descricao: "Aplicativo complementar para os alunos da academia consultarem fichas de treino, acompanharem a execução dos exercícios e visualizarem sua evolução física.",
    tecnologias: ["C# .NET MAUI", "Delphi FMX", "WebView", "PostgreSQL"],
    galeria: [
      { url: "img/projetos/meu-treino-pro/inicio.png", legenda: "Tela inicial" },
      { url: "img/projetos/meu-treino-pro/ficha-treino.png", legenda: "Ficha de treino" },
      { url: "img/projetos/meu-treino-pro/evolucao.png", legenda: "Acompanhamento da evolução" }
    ],
    link: "https://play.google.com/store/apps/details?id=com.alphatech.meutreino",
    tipoLink: "playstore"
  },
  {
    numero: "03",
    nome: "Máx.Organização",
    categoria: "Gestão comercial e financeira · Web App",
    descricao: "Aplicação web mobile-first para controle de estoque, registro de vendas com cálculo de troco, entradas de fornecedores a prazo, despesas fixas e relatórios financeiros mensais.",
    tecnologias: ["Node.js", "Express", "EJS", "PostgreSQL"],
    galeria: [
      { url: "img/projetos/max-organizacao/estoque.png", legenda: "Controle de estoque e busca" },
      { url: "img/projetos/max-organizacao/venda.png", legenda: "PDV mobile e carrinho" },
      { url: "img/projetos/max-organizacao/geral.png", legenda: "Tela geral" },
      { url: "img/projetos/max-organizacao/login.png", legenda: "Login" }
    ],
    link: "https://academia.gbmsistemas.com.br/max/login",
    tipoLink: "web",
    textoLink: "Acessar sistema ↗"
  },
  {
    numero: "04",
    nome: "Bezerra & Vasconcelos",
    categoria: "Desenvolvimento web",
    descricao: "Site institucional desenvolvido junto à GBM Soluções, painel administrativo e sistema de gestão automatizada de contatos criado sob medida para escritório de advocacia.",
    tecnologias: ["Node.js", "Express", "EJS", "PostgreSQL", "Nodemailer", "Quill.js"],
    galeria: [
      { url: "img/projetos/bev/inicio.png", legenda: "Página inicial" },
      { url: "img/projetos/bev/pilares.png", legenda: "Apresentação dos pilares" },
      { url: "img/projetos/bev/painel-admin.png", legenda: "Painel administrativo" }
    ],
    link: "https://bevadvocacia.com.br/",
    tipoLink: "web",
    textoLink: "Acessar site ↗"
  }
];

const lista = document.querySelector("#lista-projetos");

if (lista) {
  const iconePlayStore = `
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M3.86 20.93a1.45 1.45 0 0 1-.36-1V4.07a1.45 1.45 0 0 1 .36-1l10.82 10.82zM4.91 2.37l10.3 10.3 2.5-2.5L5.78 3.32a.94.94 0 0 0-.87-.95zM16.14 14.15l-1.43-1.43-10.3 10.3a.94.94 0 0 0 .87.95l11.93-6.85zM19 12.51l-2.09-1.2-1.74 1.74 1.74 1.74L19 13.6a.6.6 0 0 0 0-1.09z"/>
    </svg>
  `;

  lista.innerHTML = projetos.map((projeto) => {
    const botaoLink = projeto.link
      ? `<a class="projeto-link" href="${projeto.link}" target="_blank" rel="noopener noreferrer">
          ${projeto.tipoLink === "playstore" ? `${iconePlayStore} Ver na Google Play ↗` : (projeto.textoLink || "Acessar site ↗")}
         </a>`
      : "";

    return `
      <article class="projeto-card aparecer">
        <div class="projeto-imagem carrossel-container"
             role="region"
             aria-label="Galeria de imagens do projeto ${projeto.nome}">
          <div class="carrossel-track">
            ${projeto.galeria.map((imagem, indice) => `
              <div class="carrossel-slide">
                <img
                  src="${imagem.url}"
                  alt="${imagem.legenda || `Tela ${indice + 1} do projeto ${projeto.nome}`}"
                  loading="lazy"
                  onerror="this.replaceWith(Object.assign(document.createElement('div'), {
                    className: 'imagem-indisponivel',
                    innerHTML: '<strong>Imagem ainda não adicionada</strong><span>Adicione o arquivo:<br>${imagem.url}</span>'
                  }))">
                ${imagem.legenda ? `<span class="carrossel-legenda">${imagem.legenda}</span>` : ""}
              </div>
            `).join("")}
          </div>

          ${projeto.galeria.length > 1 ? `
            <button class="carrossel-btn prev" type="button" aria-label="Imagem anterior">‹</button>
            <button class="carrossel-btn next" type="button" aria-label="Próxima imagem">›</button>
            <div class="carrossel-indicadores" aria-label="Selecionar imagem">
              ${projeto.galeria.map((_, indice) => `
                <button class="dot ${indice === 0 ? "ativo" : ""}"
                        type="button"
                        data-index="${indice}"
                        aria-label="Ir para imagem ${indice + 1}"
                        aria-pressed="${indice === 0}"></button>
              `).join("")}
            </div>
          ` : ""}

          <span class="projeto-numero">${projeto.numero} / ${String(projetos.length).padStart(2, "0")}</span>
        </div>

        <div class="projeto-info">
          <div class="projeto-info-topo">
            <div>
              <h3>${projeto.nome}</h3>
              <span class="sobretitulo">${projeto.categoria}</span>
            </div>
            <span class="projeto-seta" aria-hidden="true">✳</span>
          </div>

          <p class="projeto-descricao">${projeto.descricao}</p>

          <div class="projeto-tecnologias">
            ${projeto.tecnologias.map(tecnologia => `<span>${tecnologia}</span>`).join("")}
          </div>

          ${botaoLink}
        </div>
      </article>
    `;
  }).join("");

  // Cada card controla seu próprio carrossel.
  document.querySelectorAll(".carrossel-container").forEach(container => {
    const track = container.querySelector(".carrossel-track");
    const slides = [...container.querySelectorAll(".carrossel-slide")];
    const dots = [...container.querySelectorAll(".dot")];

    if (slides.length <= 1) return;

    let indiceAtual = 0;
    let inicioX = 0;
    let inicioY = 0;

    const atualizar = (novoIndice) => {
      indiceAtual = (novoIndice + slides.length) % slides.length;
      track.style.transform = `translate3d(-${indiceAtual * 100}%, 0, 0)`;

      dots.forEach((dot, indice) => {
        const ativo = indice === indiceAtual;
        dot.classList.toggle("ativo", ativo);
        dot.setAttribute("aria-pressed", String(ativo));
      });
    };

    container.querySelector(".prev")?.addEventListener("click", () => atualizar(indiceAtual - 1));
    container.querySelector(".next")?.addEventListener("click", () => atualizar(indiceAtual + 1));

    dots.forEach((dot, indice) => {
      dot.addEventListener("click", () => atualizar(indice));
    });

    // Swipe no celular.
    container.addEventListener("touchstart", evento => {
      inicioX = evento.changedTouches[0].clientX;
      inicioY = evento.changedTouches[0].clientY;
    }, { passive: true });

    container.addEventListener("touchend", evento => {
      const fimX = evento.changedTouches[0].clientX;
      const fimY = evento.changedTouches[0].clientY;
      const diferencaX = inicioX - fimX;
      const diferencaY = inicioY - fimY;

      if (Math.abs(diferencaX) > 45 && Math.abs(diferencaX) > Math.abs(diferencaY)) {
        atualizar(indiceAtual + (diferencaX > 0 ? 1 : -1));
      }
    }, { passive: true });

    // Navegação por teclado quando o carrossel recebe foco.
    container.addEventListener("keydown", evento => {
      if (evento.key === "ArrowRight") atualizar(indiceAtual + 1);
      if (evento.key === "ArrowLeft") atualizar(indiceAtual - 1);
    });
  });
}


if (lista) {
  lista.innerHTML = projetos.map((projeto) => `
    <article class="projeto-card aparecer">
      <div class="projeto-imagem carrossel-container"
           role="region"
           aria-label="Galeria de imagens do projeto ${projeto.nome}">
        <div class="carrossel-track">
          ${projeto.galeria.map((imagem, indice) => `
            <div class="carrossel-slide">
              <img
                src="${imagem.url}"
                alt="${imagem.legenda || `Tela ${indice + 1} do projeto ${projeto.nome}`}"
                loading="lazy"
                onerror="this.replaceWith(Object.assign(document.createElement('div'), {
                  className: 'imagem-indisponivel',
                  innerHTML: '<strong>Imagem ainda não adicionada</strong><span>Adicione o arquivo:<br>${imagem.url}</span>'
                }))">
              ${imagem.legenda ? `<span class="carrossel-legenda">${imagem.legenda}</span>` : ""}
            </div>
          `).join("")}
        </div>

        ${projeto.galeria.length > 1 ? `
          <button class="carrossel-btn prev" type="button" aria-label="Imagem anterior">‹</button>
          <button class="carrossel-btn next" type="button" aria-label="Próxima imagem">›</button>
          <div class="carrossel-indicadores" aria-label="Selecionar imagem">
            ${projeto.galeria.map((_, indice) => `
              <button class="dot ${indice === 0 ? "ativo" : ""}"
                      type="button"
                      data-index="${indice}"
                      aria-label="Ir para imagem ${indice + 1}"
                      aria-pressed="${indice === 0}"></button>
            `).join("")}
          </div>
        ` : ""}

        <span class="projeto-numero">${projeto.numero} / 05</span>
      </div>

      <div class="projeto-info">
        <div class="projeto-info-topo">
          <div>
            <h3>${projeto.nome}</h3>
            <span class="sobretitulo">${projeto.categoria}</span>
          </div>
          <span class="projeto-seta" aria-hidden="true">✳</span>
        </div>

        <p class="projeto-descricao">${projeto.descricao}</p>

        <div class="projeto-tecnologias">
          ${projeto.tecnologias.map(tecnologia => `<span>${tecnologia}</span>`).join("")}
        </div>

        ${projeto.link ? `
          <a class="projeto-link" href="${projeto.link}" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
               <path d="M3.86 20.93a1.45 1.45 0 0 1-.36-1V4.07a1.45 1.45 0 0 1 .36-1l10.82 10.82zM4.91 2.37l10.3 10.3 2.5-2.5L5.78 3.32a.94.94 0 0 0-.87-.95zM16.14 14.15l-1.43-1.43-10.3 10.3a.94.94 0 0 0 .87.95l11.93-6.85zM19 12.51l-2.09-1.2-1.74 1.74 1.74 1.74L19 13.6a.6.6 0 0 0 0-1.09z"/>
            </svg>
Acessar sistema ↗          </a>
        ` : ""}
      </div>
    </article>
  `).join("");

  // Cada card controla seu próprio carrossel.
  document.querySelectorAll(".carrossel-container").forEach(container => {
    const track = container.querySelector(".carrossel-track");
    const slides = [...container.querySelectorAll(".carrossel-slide")];
    const dots = [...container.querySelectorAll(".dot")];

    if (slides.length <= 1) return;

    let indiceAtual = 0;
    let inicioX = 0;
    let inicioY = 0;

    const atualizar = (novoIndice) => {
      indiceAtual = (novoIndice + slides.length) % slides.length;
      track.style.transform = `translate3d(-${indiceAtual * 100}%, 0, 0)`;

      dots.forEach((dot, indice) => {
        const ativo = indice === indiceAtual;
        dot.classList.toggle("ativo", ativo);
        dot.setAttribute("aria-pressed", String(ativo));
      });
    };

    container.querySelector(".prev")?.addEventListener("click", () => atualizar(indiceAtual - 1));
    container.querySelector(".next")?.addEventListener("click", () => atualizar(indiceAtual + 1));

    dots.forEach((dot, indice) => {
      dot.addEventListener("click", () => atualizar(indice));
    });

    // Swipe: só troca de imagem quando o movimento é predominantemente horizontal.
    container.addEventListener("touchstart", evento => {
      inicioX = evento.changedTouches[0].clientX;
      inicioY = evento.changedTouches[0].clientY;
    }, { passive: true });

    container.addEventListener("touchend", evento => {
      const fimX = evento.changedTouches[0].clientX;
      const fimY = evento.changedTouches[0].clientY;
      const diferencaX = inicioX - fimX;
      const diferencaY = inicioY - fimY;

      if (Math.abs(diferencaX) > 45 && Math.abs(diferencaX) > Math.abs(diferencaY)) {
        atualizar(indiceAtual + (diferencaX > 0 ? 1 : -1));
      }
    }, { passive: true });

    // Navegação por teclado quando o carrossel recebe foco.
    container.addEventListener("keydown", evento => {
      if (evento.key === "ArrowRight") atualizar(indiceAtual + 1);
      if (evento.key === "ArrowLeft") atualizar(indiceAtual - 1);
    });
  });
}


if (lista) {
  lista.innerHTML = projetos.map((projeto) => `
    <article class="projeto-card aparecer">
      <div class="projeto-imagem carrossel-container"
           role="region"
           aria-label="Galeria de imagens do projeto ${projeto.nome}">
        <div class="carrossel-track">
          ${projeto.galeria.map((imagem, indice) => `
            <div class="carrossel-slide">
              <img
                src="${imagem.url}"
                alt="${imagem.legenda || `Tela ${indice + 1} do projeto ${projeto.nome}`}"
                loading="lazy"
                onerror="this.replaceWith(Object.assign(document.createElement('div'), {
                  className: 'imagem-indisponivel',
                  innerHTML: '<strong>Imagem ainda não adicionada</strong><span>Adicione o arquivo:<br>${imagem.url}</span>'
                }))">
              ${imagem.legenda ? `<span class="carrossel-legenda">${imagem.legenda}</span>` : ""}
            </div>
          `).join("")}
        </div>

        ${projeto.galeria.length > 1 ? `
          <button class="carrossel-btn prev" type="button" aria-label="Imagem anterior">‹</button>
          <button class="carrossel-btn next" type="button" aria-label="Próxima imagem">›</button>
          <div class="carrossel-indicadores" aria-label="Selecionar imagem">
            ${projeto.galeria.map((_, indice) => `
              <button class="dot ${indice === 0 ? "ativo" : ""}"
                      type="button"
                      data-index="${indice}"
                      aria-label="Ir para imagem ${indice + 1}"
                      aria-pressed="${indice === 0}"></button>
            `).join("")}
          </div>
        ` : ""}

        <span class="projeto-numero">${projeto.numero} / 05</span>
      </div>

      <div class="projeto-info">
        <div class="projeto-info-topo">
          <div>
            <h3>${projeto.nome}</h3>
            <span class="sobretitulo">${projeto.categoria}</span>
          </div>
          <span class="projeto-seta" aria-hidden="true">✳</span>
        </div>

        <p class="projeto-descricao">${projeto.descricao}</p>

        <div class="projeto-tecnologias">
          ${projeto.tecnologias.map(tecnologia => `<span>${tecnologia}</span>`).join("")}
        </div>

        ${projeto.link ? `
          <a class="projeto-link" href="${projeto.link}" target="_blank" rel="noopener noreferrer">
          Acessar sistema ↗
          </a>
        ` : ""}
      </div>
    </article>
  `).join("");

  // Cada card controla seu próprio carrossel.
  document.querySelectorAll(".carrossel-container").forEach(container => {
    const track = container.querySelector(".carrossel-track");
    const slides = [...container.querySelectorAll(".carrossel-slide")];
    const dots = [...container.querySelectorAll(".dot")];

    if (slides.length <= 1) return;

    let indiceAtual = 0;
    let inicioX = 0;
    let inicioY = 0;

    const atualizar = (novoIndice) => {
      indiceAtual = (novoIndice + slides.length) % slides.length;
      track.style.transform = `translate3d(-${indiceAtual * 100}%, 0, 0)`;

      dots.forEach((dot, indice) => {
        const ativo = indice === indiceAtual;
        dot.classList.toggle("ativo", ativo);
        dot.setAttribute("aria-pressed", String(ativo));
      });
    };

    container.querySelector(".prev")?.addEventListener("click", () => atualizar(indiceAtual - 1));
    container.querySelector(".next")?.addEventListener("click", () => atualizar(indiceAtual + 1));

    dots.forEach((dot, indice) => {
      dot.addEventListener("click", () => atualizar(indice));
    });

    // Swipe: só troca de imagem quando o movimento é predominantemente horizontal.
    container.addEventListener("touchstart", evento => {
      inicioX = evento.changedTouches[0].clientX;
      inicioY = evento.changedTouches[0].clientY;
    }, { passive: true });

    container.addEventListener("touchend", evento => {
      const fimX = evento.changedTouches[0].clientX;
      const fimY = evento.changedTouches[0].clientY;
      const diferencaX = inicioX - fimX;
      const diferencaY = inicioY - fimY;

      if (Math.abs(diferencaX) > 45 && Math.abs(diferencaX) > Math.abs(diferencaY)) {
        atualizar(indiceAtual + (diferencaX > 0 ? 1 : -1));
      }
    }, { passive: true });

    // Navegação por teclado quando o carrossel recebe foco.
    container.addEventListener("keydown", evento => {
      if (evento.key === "ArrowRight") atualizar(indiceAtual + 1);
      if (evento.key === "ArrowLeft") atualizar(indiceAtual - 1);
    });
  });
}
