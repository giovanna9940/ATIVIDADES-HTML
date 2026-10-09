 let fraseAtual = 0;
    const frases = ["criar sites", "desenhar telas", "resolver problemas", "aprender coisas novas"];

    function trocarTema() {
      document.body.classList.toggle("escuro");
    }

    function enviar(e) {
      e.preventDefault();
      document.getElementById("botaoEnviar").textContent = "Enviado";
    }

    function mostrarFoto(campo) {
      const arquivo = campo.files[0];
      if (!arquivo) return;

      const leitor = new FileReader();
      leitor.onload = function (e) {
        const caixas = document.querySelectorAll(".foto");
        for (let n = 0; n < caixas.length; n++) {
          caixas[n].style.backgroundImage = "url(" + e.target.result + ")";
        }
      };
      leitor.readAsDataURL(arquivo);
    }

    function abrirCertificado(cartao) {
      const janela = document.getElementById("janelaCert");
      janela.querySelector("img").src = cartao.querySelector("img").src;
      janela.showModal();
    }

    function fecharCertificado() {
      document.getElementById("janelaCert").close();
    }

    function teclaCertificado(e, cartao) {
      if (e.key == "Enter" || e.key == " ") {
        e.preventDefault();
        abrirCertificado(cartao);
      }
    }

    document.getElementById("janelaCert").addEventListener("click", function (e) {
      if (e.target == this) fecharCertificado();
    });

    const janelaMenu = document.getElementById("janelaMenu");
    const botaoMenu = document.getElementById("botaoMenu");

    function abrirMenu() {
      janelaMenu.showModal();
      botaoMenu.setAttribute("aria-expanded", "true");
    }

    function fecharMenu() {
      janelaMenu.close();
    }

    janelaMenu.addEventListener("click", function (e) {
      if (e.target == janelaMenu || e.target.closest("a")) fecharMenu();
    });

    janelaMenu.addEventListener("close", function () {
      botaoMenu.setAttribute("aria-expanded", "false");
    });

    const secoes = ["inicio", "sobre", "trajetoria", "habilidades", "projetos", "certificados", "redes", "contato"];
    const nomesSecoes = { inicio: "Início", sobre: "Sobre", trajetoria: "Trajetória", habilidades: "Skills", projetos: "Projetos", certificados: "Certificados", redes: "Redes", contato: "Contato" };
    let secaoAtiva = "";
    let secaoTravada = "";
    let timerTrava;
    let menuEsperando = false;

    function secaoVisivel() {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        return secoes[secoes.length - 1];
      }

      const limite = document.querySelector(".menu").getBoundingClientRect().bottom + 30;
      let atual = secoes[0];
      for (let n = 0; n < secoes.length; n++) {
        if (document.getElementById(secoes[n]).getBoundingClientRect().top <= limite) atual = secoes[n];
      }
      return atual;
    }

    function marcarSecao(id) {
      if (id == secaoAtiva) return;
      secaoAtiva = id;

      const links = document.querySelectorAll(".links a, .menu-links a");
      for (let n = 0; n < links.length; n++) {
        const ativo = links[n].getAttribute("href") == "#" + id;
        links[n].classList.toggle("ativo", ativo);
        if (ativo) links[n].setAttribute("aria-current", "location");
        else links[n].removeAttribute("aria-current");
      }
      document.getElementById("rotuloSecao").textContent = " · " + nomesSecoes[id];
    }

    function destravarSecao() {
      secaoTravada = "";
      marcarSecao(secaoVisivel());
    }

    function aoRolarMenu() {
      if (secaoTravada) {
        clearTimeout(timerTrava);
        timerTrava = setTimeout(destravarSecao, 150);
        return;
      }
      if (menuEsperando) return;
      menuEsperando = true;
      requestAnimationFrame(function () {
        menuEsperando = false;
        marcarSecao(secaoVisivel());
      });
    }

    document.addEventListener("click", function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href").slice(1);
      if (secoes.indexOf(id) < 0) return;

      secaoTravada = id;
      marcarSecao(id);
      clearTimeout(timerTrava);
      timerTrava = setTimeout(destravarSecao, 150);
    });

    window.addEventListener("scroll", aoRolarMenu, { passive: true });
    window.addEventListener("resize", destravarSecao);
    window.addEventListener("load", destravarSecao);
    document.fonts.ready.then(destravarSecao);
    marcarSecao(secaoVisivel());

    const nome = "Giovanna Antunes";
    let letra = 0;

    // animacao do nome digitando (feita com IA)
    function digitarNome() {
      const texto = nome.slice(0, letra).replace(" ", "<br>");
      document.getElementById("nomeDigitado").innerHTML = texto;
      letra++;
      if (letra <= nome.length) setTimeout(digitarNome, 120);
    }

    // animacao das frases do topo (feita com IA)
    function trocarFrase() {
      const frase = document.getElementById("frase");
      frase.textContent = frases[fraseAtual];

      frase.classList.remove("troca");
      void frase.offsetWidth;
      frase.classList.add("troca");

      fraseAtual = fraseAtual + 1;
      if (fraseAtual == frases.length) fraseAtual = 0;
    }

    // animacao dos carrosseis (feita com IA)
    function repetir(itens, vezes) {
      let html = "";
      for (let n = 0; n < vezes; n++) {
        for (let i = 0; i < itens.length; i++) {
          html = html + "<span>" + itens[i] + "</span>";
        }
      }
      return html;
    }

    function montarFaixas() {
      document.getElementById("faixaTec").innerHTML = repetir(["JavaScript", "Figma", "C#", "MySQL", "HTML", "CSS"], 8);
      document.getElementById("faixaContato").innerHTML = repetir(["Entre em contato //"], 24);
    }

    // animacao dos circulos das skills (feita com IA)
    function encherSkills() {
      const aneis = document.querySelectorAll(".anel");
      for (let n = 0; n < aneis.length; n++) {
        const nivel = aneis[n].dataset.nivel;
        aneis[n].style.strokeDashoffset = 314 * (1 - nivel / 100);
      }
    }

    const vigia = new IntersectionObserver(function (entradas) {
      if (entradas[0].isIntersecting) encherSkills();
    });
    vigia.observe(document.getElementById("listaSkills"));

    // animacao da linha do tempo (feita com IA)
    const TAMANHO_ONDA = 420;

    function calcularX(y, centro, curva, fimY) {
      const suave = Math.max(0, Math.min(1, (fimY - y) / 160));
      return centro + curva * suave * Math.sin((y / TAMANHO_ONDA) * 2 * Math.PI);
    }

    function desenharLinha() {
      const linha = document.querySelector(".linha");
      const svg = document.getElementById("desenhoLinha");
      const itens = document.querySelectorAll(".item");
      const fimY = document.querySelector(".fim").offsetTop;
      const celular = window.innerWidth <= 700;

      const centro = celular ? 14 : linha.offsetWidth / 2;
      const curva = celular ? 7 : 12;

      svg.setAttribute("viewBox", "0 0 " + linha.offsetWidth + " " + linha.offsetHeight);

      let caminho = "M " + centro + " 0";
      for (let y = 4; y <= fimY; y += 4) {
        caminho = caminho + " L " + calcularX(y, centro, curva, fimY) + " " + y;
      }

      let desenho = '<path class="fundo" d="' + caminho + '"/>';
      desenho = desenho + '<path class="cheia" d="' + caminho + '"/>';

      for (let n = 0; n < itens.length; n++) {
        const y = itens[n].offsetTop + 24;
        desenho = desenho + '<circle cx="' + calcularX(y, centro, curva, fimY) + '" cy="' + y + '" r="7"/>';
      }
      svg.innerHTML = desenho;

      const cheia = svg.querySelector(".cheia");
      const tamanho = cheia.getTotalLength();
      cheia.style.strokeDasharray = tamanho;
      cheia.style.strokeDashoffset = tamanho;

      atualizarLinha();
    }

    let esperando = false;

    function aoRolar() {
      if (esperando) return;
      esperando = true;
      requestAnimationFrame(function () {
        esperando = false;
        atualizarLinha();
      });
    }

    function atualizarLinha() {
      const linha = document.querySelector(".linha");
      const cheia = linha.querySelector(".cheia");
      if (!cheia) return;

      const fim = document.querySelector(".fim");
      const fimY = fim.offsetTop;

      let y = window.innerHeight * 0.6 - linha.getBoundingClientRect().top;
      if (y < 0) y = 0;
      if (y > fimY) y = fimY;

      cheia.style.strokeDashoffset = cheia.getTotalLength() * (1 - y / fimY);

      const bolinhas = linha.querySelectorAll("circle");
      const itens = linha.querySelectorAll(".item");

      for (let n = 0; n < itens.length; n++) {
        const yItem = itens[n].offsetTop + 24;
        bolinhas[n].classList.toggle("aceso", yItem < y);
        if (yItem < y + 100) itens[n].classList.add("visivel");
      }

      fim.classList.toggle("aceso", y >= fimY - 2);
    }

    digitarNome();
    trocarFrase();
    montarFaixas();
    desenharLinha();

    setInterval(trocarFrase, 3200);
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", desenharLinha);
    window.addEventListener("load", desenharLinha);
    document.fonts.ready.then(desenharLinha);
