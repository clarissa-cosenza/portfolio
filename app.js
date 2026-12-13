{
  const FALLBACK = window.CASES || [];
  const EMAIL = "clarissampc@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/clarissa-cosenza/";
  const app = document.getElementById("app");
  const TONES = [["violet", "Roxo"], ["pink", "Rosa"], ["blue", "Azul"], ["green", "Verde"], ["teal", "Verde-água"], ["amber", "Âmbar"]];

  // ---------- state ----------
  const state = {
    db: null, assets: null, canEdit: false,
    dbCases: null,          // array of {id, ...data} from the CMS, or null when not loaded
    dbStatus: "loading",    // loading | ready | offline | error
    editing: null,          // draft object while the editor is open
    dirty: false,
    notice: "",
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Case paragraphs: **like this** marks the key phrases a skimming reader should catch
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const safeUrl = (u) => { u = String(u ?? ""); return /^(assets\/[\w./-]+|\/_blob\/[\w.-]+)$/.test(u) ? u : ""; };
  const tone = (t) => (TONES.some(([k]) => k === t) ? t : "violet");
  const slugify = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "case";
  const clone = (o) => JSON.parse(JSON.stringify(o));

  // All cases known (CMS when it has data, otherwise the built-in copy)
  const allCases = () => {
    if (state.dbCases && state.dbCases.length) return [...state.dbCases].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return FALLBACK.map((c, i) => ({ ...c, order: i, status: "published", featured: true, layout: c.slug === "bevents" ? "personas" : "padrao", legacyPath: c.slug === "fluxo-startups" ? "/fluxo_startups" : "/" + c.slug }));
  };
  const publicCases = () => allCases().filter((c) => c.status === "published" && c.featured !== false);
  const findCase = (key) => allCases().find((c) => c.slug === key || (c.legacyPath || "").replace(/^\//, "") === key);
  const caseHref = (c) => `#${encodeURIComponent(c.slug)}`;

  // ---------- shared UI ----------
  const icons = {
    arrowUp: ["M12 19V5", "M5 12l7-7 7 7"], close: ["M18 6 6 18", "M6 6l12 12"],
    zoomIn: ["M21 21l-4.3-4.3", "M11 8v6", "M8 11h6"], zoomOut: ["M21 21l-4.3-4.3", "M8 11h6"],
  };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${name.startsWith("zoom") ? '<circle cx="11" cy="11" r="7"/>' : ""}${icons[name].map((d) => `<path d="${d}"/>`).join("")}</svg>`;

  let zoomables = [];
  // Optional framing for a thumbnail: zoom in and shift where the image sits in its frame (the lightbox shows it whole)
  const cropStyle = (c) => {
    if (!c || typeof c !== "object") return "";
    const n = (v, d, lo, hi) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d);
    return ` style="object-position:${n(c.x, 50, 0, 100)}% ${n(c.y, 0, 0, 100)}%;scale:${n(c.zoom, 1, 1, 4)};transform-origin:${n(c.ox, 50, 0, 100)}% ${n(c.oy, 0, 0, 100)}%"`;
  };
  const zoomable = (img, eager = false) => {
    const url = safeUrl(img?.url); if (!url) return "";
    // A screen recording plays in place of the still: muted, looping, with the still as its poster (no autoplay for reduced motion)
    const video = safeUrl(img.video);
    if (video) {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      return `<div class="zoomable-image is-video"><video src="${video}" poster="${url}" width="${+img.width || 1600}" height="${+img.height || 1000}" muted loop playsinline preload="metadata" ${still ? "controls" : "data-autoplay"} aria-label="${esc(img.alt)}"></video></div>`;
    }
    const i = zoomables.push({ ...img, url }) - 1;
    return `<button class="zoomable-image" type="button" data-zoom="${i}" aria-label="Ampliar: ${esc(img.alt)}"><img src="${url}" alt="${esc(img.alt)}" width="${+img.width || 1600}" height="${+img.height || 1000}"${cropStyle(img.crop)} ${eager ? "" : 'loading="lazy"'} decoding="async"></button>`;
  };

  const header = () => `
    <header class="site-header">
      <a class="brand" href="#home">Home</a>
      <nav aria-label="Navegação principal"><a href="#portfolio">Portfólio</a><a href="#about-me">Sobre mim</a>${state.canEdit ? '<a href="#admin" class="nav-admin">Gerenciar cases</a>' : ""}</nav>
    </header>`;

  const tagsHtml = (tags = [], hero = false) => tags.length ? `<ul class="case-tags ${hero ? "case-tags--hero" : ""}" aria-label="Tags do case">${tags.map((t) => `<li data-tone="${tone(t.tone)}">${esc(t.label)}</li>`).join("")}</ul>` : "";

  const contact = ({ compact = false, home = false, small = false } = {}) => `
    <section class="contact page-shell ${compact ? "contact--compact" : ""} ${home ? "contact--home" : ""}">
      <div class="contact-copy">
        <h2 ${small ? 'style="font-size:32px"' : ""}>${compact ? "Vamos trabalhar juntos!" : "Entre em contato"}</h2>
        ${compact ? "" : "<p>Tem um projeto, uma ideia ou uma oportunidade em mente? Vamos conversar! Estou sempre aberta a trocar experiências, conhecer novos desafios e explorar possibilidades de colaboração.</p>"}
      </div>
      <div class="contact-actions" ${home ? 'style="align-items:center"' : ""}>
        <a class="button button--dark" href="mailto:${EMAIL}?subject=Contato%20pelo%20portf%C3%B3lio">Envie um e-mail</a>
        <a class="button button--outline" href="${LINKEDIN}" target="_blank" rel="noreferrer">Veja meu LinkedIn</a>
      </div>
    </section>`;

  const grid = (heading = true) => {
    const cs = publicCases();
    return `
    <main class="${heading ? "" : "grid-home-wrap"}">
      ${heading ? '<section class="page-intro page-shell page-intro--compact"><h1>Portfolio</h1></section>' : ""}
      <section class="portfolio-grid page-shell portfolio-grid--two ${heading ? "" : "portfolio-grid--home"}" aria-label="Projetos">
        ${cs.length ? cs.map((c) => `
          <a class="portfolio-card" href="${caseHref(c)}">
            <div class="portfolio-image">${(() => { const im = safeUrl(c.cardImage?.url) ? c.cardImage : c.cover; return safeUrl(im?.url) ? `<img src="${safeUrl(im.url)}" alt="" width="${+im.width || 1600}" height="${+im.height || 1000}">` : ""; })()}</div>
            <div class="portfolio-meta"><h2>${esc(c.title)}</h2><span>${esc(c.year)}</span></div>
            <p class="portfolio-description">${esc(c.summary)}</p>
            ${tagsHtml(c.tags)}
          </a>`).join("") : '<p class="empty-state">Nenhum case publicado ainda.</p>'}
      </section>
      ${heading ? contact() : ""}
    </main>`;
  };

  const QUOTE = "“Design é, essencialmente, um ato de comunicação, que exige uma compreensão profunda da pessoa com quem o designer está se comunicando.”";
  const pillars = [
    ["Pensamento crítico", "Acredito que boas soluções começam com boas perguntas. Tenho interesse pela investigação e pelo questionamento de premissas desde a graduação, quando fui aluna de Iniciação Científica. Esse interesse me levou ao mestrado em Design pela Universidade Federal do Rio de Janeiro (UFRJ), experiência que fortaleceu meu olhar analítico e minha capacidade de aprofundar problemas antes de propor caminhos."],
    ["Design como ferramenta de comunicação", "Minha formação em Design me ensinou a pensar visualmente e a transformar ideias em mensagens compreensíveis. Vejo o desenho não apenas como uma forma de expressão, mas como uma ferramenta para organizar pensamentos, comunicar conceitos e aproximar diferentes pessoas em torno de uma mesma ideia."],
    ["Aprendizado contínuo", "Minha transição do Design para Produto ampliou minha maneira de enxergar o trabalho. Passei a considerar não apenas a experiência e a interface, mas também a estratégia, os objetivos de negócio e a viabilidade das soluções. Tenho curiosidade por novos conhecimentos e tecnologias que me ajudem a expandir perspectivas e possibilidades."],
  ];

  const home = () => `
    ${header()}
    <section class="home-editorial page-shell">
      <div class="home-editorial-profile py-36">
        <div><h1>Clarissa Cosenza</h1><p class="home-editorial-location">Rio de Janeiro, Brasil</p></div>
        <div class="home-editorial-portrait">${zoomable({ url: "assets/portrait.webp", alt: "Clarissa Cosenza sorrindo, em frente a uma parede amarela", width: 1145, height: 1400 }, true)}</div>
        <div class="home-editorial-links"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${LINKEDIN}" target="_blank" rel="noreferrer">LinkedIn</a></div>
      </div>
      <div class="home-editorial-intro py-36">
        <h2>Designer de Produto</h2>
        <p class="home-editorial-description">Da pesquisa com usuários à definição de estratégia, colaboro com times de tecnologia para criar produtos que geram valor para pessoas e negócios.</p>
        <a class="home-editorial-link" href="#portfolio">Conheça meu trabalho</a>
      </div>
      <div class="home-editorial-principles py-36">
        <h2 class="home-editorial-label">alguns pilares</h2>
        ${pillars.map(([t, p], i) => `<article><span>0${i + 1}</span><h3>${t}</h3><p>${p}</p></article>`).join("")}
      </div>
    </section>
    <section class="quote quote--immersive page-shell" data-quote>
      <blockquote aria-label="${esc(QUOTE)}">${QUOTE.split(" ").map((w) => `<span class="quote-word" aria-hidden="true">${esc(w)}</span>`).join("")}</blockquote>
      <p class="quote-attribution">Don Norman — The Design of Everyday Things, <span>Tradução livre.</span></p>
    </section>
    ${grid(false)}
    ${contact({ home: true })}`;

  const experience = [
    { date: "Mai 2025 – Atual", title: "Product Designer & Product Owner - Iniciativa fis", text: "Atuação como Product Designer no desenvolvimento e na evolução de produtos digitais internos e externos (web e mobile), conectando estratégia de produto, experiência do usuário e tecnologia em um ambiente ágil.", details: ["Liderança de design de um sistema de credenciamento utilizado em eventos com mais de 6.000 participantes, abrangendo definição de fluxos, interfaces, testes de usabilidade e colaboração com a equipe de desenvolvimento.", "Co-criação dos fluxos e interfaces do aplicativo B.Events, utilizado como suporte em eventos do setor de Saúde e Inovação, com cerca de 8.000 participantes.", "Contribuição para a evolução contínua de um ecossistema de produtos digitais para eventos."] },
    { date: "Mai 2023 – Fev 2024", title: "Designer de marketing - Iniciativa fis", text: "Atuei como Designer na equipe de Marketing, desenvolvendo peças e campanhas de comunicação para diferentes projetos e públicos da Iniciativa FIS, antes de realizar uma transição interna para a área de Produtos Digitais." },
    { date: "Dez 2021 – Mai 2022", title: "Designer gráfica freelancer - Estúdio Biabum", text: "Contribuí para projetos de identidade e comunicação de diferentes clientes, incluindo a identidade visual da loja da FARM no Le Bon Marché, em Paris, e o Relatório de Sustentabilidade da FARM." },
  ];

  const about = () => `
    ${header()}
    <main>
      <section class="about-hero"><div class="page-shell">
        <h1>Sobre mim</h1>
        <div class="about-lead">
          <img class="about-portrait" src="assets/ref/677111563b859006da078f2d78d1357907276bed.webp" alt="Retrato em preto e branco de Clarissa Cosenza" width="320" height="320">
          <div><p>Sou Product Designer, com formação em Comunicação Visual e mestrado em Design pela UFRJ. Trabalho na interseção entre Design e Produto, conectando experiência do usuário, estratégia e tecnologia para desenvolver soluções digitais relevantes.</p><p>Minha experiência reúne UX/UI, gestão de produtos e colaboração com equipes multidisciplinares. Tenho interesse especial em inteligência artificial e em novas possibilidades para o desenvolvimento de produtos digitais.</p></div>
        </div>
      </div></section>
      <section class="resume-section page-shell py-80"><h2>Experiência</h2><div class="timeline">
        ${experience.map((e) => `<article><p class="eyebrow" style="font-size:12px">${e.date}</p><h3>${e.title}</h3><p>${e.text}</p>${e.details ? `<strong>Principais resultados e impactos:</strong><ul>${e.details.map((d) => `<li>${d}</li>`).join("")}</ul>` : ""}</article>`).join("")}
      </div></section>
      <section class="education page-shell py-80"><div><h2>Formação</h2>
        <article><span>2022 · 2024</span><h3>Mestrado em Design</h3><p>Pós-Graduação em Design da Escola de Belas Artes da Universidade Federal do Rio de Janeiro (UFRJ)</p></article>
        <article><span>2016 · 2021</span><h3>Graduação em Design &amp; Comunicação Visual</h3><p>Universidade Federal do Rio de Janeiro (UFRJ)</p></article>
        <article><span>Jan 2019 · Ago 2019</span><h3>Intercâmbio Acadêmico</h3><p>Design e Multimédia da Universidade de Coimbra</p></article>
      </div></section>
      <section class="courses page-shell py-80"><h2>Cursos &amp; Licenças</h2><p>Minha formação complementar reúne cursos de UX/UI Design e Product Design, com foco em pesquisa com usuários, experiência digital, design de interfaces e processos de desenvolvimento de produtos.</p><ul><li>Muda Carreira | 2026 — Formação em UX Design</li><li>UX Design Institute x ESPM | 2025 — Professional Certificate in UX Design</li><li>Coderhouse | 2025 — Formação em UX Design</li></ul>
        <div class="credential-gallery">
          <a class="credential-link" href="https://ux-design.muda.la/" target="_blank" rel="noreferrer"><img class="square contain" src="assets/ref/credential-muda-carreira-square.webp" alt="Identidade visual da formação Muda Carreira" width="972" height="972"></a>
          <a class="credential-link" href="https://uxdi.espm.br/" target="_blank" rel="noreferrer"><img class="square" src="assets/ref/488662b3c6edf5f492289b640d084dcce82cdff7.webp" alt="UX Design Institute em parceria com a ESPM" width="739" height="739"></a>
          <a class="credential-link" href="https://app.coderhouse.com/login" target="_blank" rel="noreferrer"><img class="square" src="assets/ref/coderhouse-1536.webp" alt="Coderhouse" width="1536" height="1536"></a>
        </div>
      </section>
      ${contact()}
    </main>`;

  const caseNav = (current) => {
    const cs = publicCases();
    const i = cs.findIndex((c) => c.id === current.id);
    if (cs.length < 2 || i < 0) return "";
    const pair = [cs[(i - 1 + cs.length) % cs.length], cs[(i + 1) % cs.length]];
    return `<nav class="case-navigation page-shell" aria-label="Navegação entre cases">${pair.map((c, n) => `
      <a href="${caseHref(c)}" class="case-navigation-card ${n ? "case-navigation-card--next" : ""}">
        <span class="case-navigation-label">${n ? "Próximo case" : "Case anterior"}</span>
        <div class="case-navigation-preview">${safeUrl(c.cover?.url) ? `<img src="${safeUrl(c.cover.url)}" alt="" loading="lazy">` : ""}</div>
        <div class="case-navigation-title"><h2>${esc(c.title)}</h2><span>${esc(c.year)}</span></div>
      </a>`).join("")}</nav>`;
  };


  // ---------- research blocks (slides rebuilt as real text) ----------
  const list = (items = []) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  // ---------- design system of the startups form, rebuilt from its Figma components ----------
  const designSystem = () => {
    const ic = (f, w = 24, h = w, alt = "") => `<img src="assets/ds/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy">`;
    const card = (label, body, wide = false) => `<section class="ds-card${wide ? " ds-card--wide" : ""}"><h3 class="ds-label">${label}</h3>${body}</section>`;
    // one form field: state = default | focus | filled | error
    const field = ({ label, state, value = "", placeholder = "", counter = "", info = false, kind = "text", msg = "" }) => {
      const caret = state === "focus" && kind !== "select" ? '<span class="ds-caret"></span>' : "";  // a select has no text cursor
      const text = value ? `<span class="ds-value">${value}${caret}</span>` : `<span class="ds-placeholder">${placeholder}</span>${caret}`;
      const after = state === "filled" ? ic("check.svg") : state === "error" ? ic("error.svg") : '<span class="ds-icon-gap"></span>';
      let control;
      if (kind === "phone") control = `<div class="ds-input ds-input--ddi">${ic("brasil.svg", 27, 19)}<span class="ds-value">+55</span></div><div class="ds-input">${text}</div>`;
      else if (kind === "select") control = `<div class="ds-input ds-input--select"><span class="ds-select-text">${text}</span>${ic("chevron.svg")}</div>`;
      else control = `<div class="ds-input${kind === "textarea" ? " ds-input--area" : ""}">${text}</div>`;
      return `<div class="ds-field" data-state="${state}">
        <div class="ds-field-label"><span>${label}<b>*</b></span>${info ? ic("info.svg", 18) : ""}${counter ? `<small>${counter}</small>` : ""}</div>
        <div class="ds-field-row">${control}${after}</div>
        <p class="ds-field-msg">${msg}</p>
      </div>`;
    };
    const rows = [
      { label: "E-mail", values: [{ placeholder: "nome@empresa.com" }, { value: "maria@vital" }, { value: "maria@vitalis.com" }, { value: "maria@vitalis", msg: "E-mail inválido" }] },
      { label: "Nome da startup", info: true, values: [{ counter: "0/15" }, { value: "Vitalis", counter: "7/15" }, { value: "Vitalis Saúde", counter: "13/15" }, { value: "Vitalis Saúde Digital", counter: "21/15", msg: "Limite de caracteres ultrapassado" }] },
      { label: "Segmento", kind: "select", values: [{ placeholder: "Selecione" }, { placeholder: "Selecione" }, { value: "Healthtech" }, { placeholder: "Selecione", msg: "Campo obrigatório" }] },
      { label: "Celular", kind: "phone", values: [{}, { value: "(21) 9" }, { value: "(21) 97450-1567" }, { value: "(21) 8745", msg: "Número inválido" }] },
      { label: "Descreva a solução", kind: "textarea", values: [{ counter: "0/250" }, { value: "Plataforma que conecta", counter: "22/250" }, { value: "Conecta clínicas a pacientes com triagem por IA.", counter: "64/250" }, { value: "Conecta clínicas a pacientes com triagem por IA e prontuário...", counter: "263/250", msg: "Limite de caracteres ultrapassado" }] },
    ];
    const states = [["default", "Padrão"], ["focus", "Foco"], ["filled", "Preenchido"], ["error", "Erro"]];
    const fields = `<div class="ds-states">${states.map(([st, name], i) => `<div class="ds-state"><p class="ds-state-name">${name}</p>${rows.map((r) => field({ ...r, ...r.values[i], state: st })).join("")}</div>`).join("")}</div>`;

    const steps = ["100", "113", "125", "200", "300", "400", "500", "525", "550", "575", "600"];
    const palette = {
      Pear: ["#f1ffce", "#e4ff98", "#d7ff25", "#c5f000", "#b5dd00", "#a3c800", "#8cac00", "#7b9800", "#667f00", "#506500", "#374400"],
      Avocado: ["#e5fff1", "#cdffe4", "#b1ffd7", "#00ffa1", "#00f08b", "#00d97e", "#01bc6d", "#00a65e", "#008a4e", "#006c3b", "#004a27"],
      Apricot: ["#fff9f3", "#fff2e9", "#ffecde", "#ffd7bd", "#ffbd90", "#fe9c53", "#ff7101", "#e86200", "#c25200", "#9b3f00", "#6a2900"],
      Sky: ["#f0fbff", "#e4f8ff", "#d7f5ff", "#a7ebff", "#5cdefe", "#00ccff", "#00b0e1", "#009bc7", "#0082a6", "#006583", "#01455a"],
    };
    const colors = `<div class="ds-palette-scroll"><div class="ds-palette" role="table" aria-label="Paleta de cores">
      <div role="row"><span role="columnheader"></span>${steps.map((n) => `<span role="columnheader">${n}</span>`).join("")}</div>
      ${Object.entries(palette).map(([name, hexes]) => `<div role="row"><span role="rowheader">${name}</span>${hexes.map((h, i) => `<span role="cell" style="background:${h}" title="${name} ${steps[i]} · ${h}"></span>`).join("")}</div>`).join("")}
    </div></div>`;

    const levels = [
      ["rocket.svg", "Rocket", "Protótipo de Produto", "representação da solução, que pode ser gráfica/material em escala reduzida (não funcional) ou uma versão inicial da solução que seja funcional, mas que ainda não teve iniciado o seu processo de validação.", true],
      ["runner.svg", "Runner", "Mínimo Produto Viável (MVP) Validado", "nestes casos, admitem-se as startups com MVP e que tenham iniciado a comercialização da solução, a título de validação, há no máximo 5 anos.", false],
      ["walker.svg", "Walker", "Comercialização e Expansão", "startups com solução validada e já comercializada, focadas em crescimento, aumento de mercado e fortalecimento da operação para escalar o negócio.", false],
    ];
    const selectors = `<div class="ds-selectors">${levels.map(([icon, name, strong, text, on]) => `<div class="ds-selector${on ? " is-on" : ""}"><span class="ds-selector-icon">${ic(icon, 16)}</span><div><p class="ds-selector-name">${name}</p><p><strong>${strong}</strong>: ${text}</p></div>${ic(on ? "radio-on.svg" : "radio-off.svg", 20)}</div>`).join("")}</div>`;

    const nav = `<div class="ds-nav">
      <div class="ds-navbar"><img src="assets/ds/logo-fswk.webp" width="131" height="80" alt="fswk Rio" loading="lazy"><img class="ds-avatar" src="assets/ds/avatar.webp" width="44" height="44" alt="" loading="lazy"></div>
      <div class="ds-phone">
        <div class="ds-statusbar"><span>10:48</span><span class="ds-island"></span><span class="ds-levels">${ic("cell.svg", 19, 12)}${ic("wifi.svg", 17, 12)}${ic("battery.svg", 27, 14)}</span></div>
        <div class="ds-navbar ds-navbar--mobile"><img src="assets/ds/logo-fswk.webp" width="66" height="40" alt="fswk Rio" loading="lazy"><img class="ds-avatar" src="assets/ds/avatar.webp" width="40" height="40" alt="" loading="lazy"></div>
      </div>
    </div>`;

    const controls = `<div class="ds-controls">
      <div class="ds-controls-row">
        <div class="ds-buttons"><span class="ds-btn ds-btn--secondary">Voltar</span><span class="ds-btn ds-btn--primary">Próximo</span></div>
        <div class="ds-toggles">${ic("radio-off.svg", 20)}<span class="ds-checkbox"></span>${ic("radio-on.svg", 20)}${ic("check-on.svg", 20)}</div>
      </div>
      <div class="ds-buttons ds-buttons--disabled"><span class="ds-btn ds-btn--secondary">Voltar</span><span class="ds-btn ds-btn--primary">Próximo</span></div>
      <div class="ds-footer"><span>${ic("globe.svg")}Site #fswk26</span><span>${ic("whatsapp.svg")}Fale Conosco</span></div>
      <div class="ds-progress"><div>${Array.from({ length: 8 }, (_, i) => `<span${i < 3 ? ' class="is-done"' : ""}></span>`).join("")}</div><small>3 de 8</small></div>
    </div>`;

    const uploads = `<div class="ds-uploads">
      <div class="ds-upload ds-upload--empty">${ic("upload.svg")}<strong>Adicione seu arquivo</strong></div>
      <div class="ds-upload"><div class="ds-upload-file">${ic("doc.svg", 40)}<div><strong class="is-ok">PitchDeckVitalis.pdf</strong><span>20 KB</span></div>${ic("delete.svg")}</div><p><u>Substituir arquivo</u> • <u>Fazer download</u></p></div>
      <div class="ds-upload is-error"><div class="ds-upload-file">${ic("doc-error.svg", 40)}<div><strong>Document.pdf</strong><span>Falha no upload, tente novamente</span></div>${ic("delete.svg")}</div><p><u>Reenviar arquivo</u></p></div>
    </div>`;

    const status = [
      ["st-analise.svg", "Candidatura em análise", "Avaliação da candidatura.", true],
      ["st-entrevista-off.svg", "Entrevista agendada", "Realização de entrevista com o responsável pela startup."],
      ["st-radar-off.svg", "Radar de Inovação", "Preenchimento do Radar de Inovação por parte do responsável pela candidatura.", false, true],
      ["st-validacao.svg", "Validação dos dados", "Revisão e confirmação dos dados enviados."],
      ["st-aprovacao.svg", "Aprovação final", "Publicação da startup como uma parceira oficial da fswk26."],
    ];
    const timeline = `<ol class="ds-timeline">${status.map(([icon, t, d, on, whole]) => `<li${on ? ' class="is-on"' : ""}><span class="ds-step${whole ? " ds-step--whole" : ""}">${whole ? ic(icon, 29) : ic(icon, 20)}</span><div><p>${t}</p><small>${d}</small></div></li>`).join("")}</ol>`;

    const segNames = ["Marketplace & Plataformas Digitais", "Telemedicina & Telesaúde", "Bem-Estar & Saúde Mental", "Biotecnologia e Terapias Avançadas", "Dispositivos Médicos, IoT & Wearables", "Home Care", "Saúde Populacional & Corporativa", "Medicina Alternativa & Integrativa", "Medicina Diagnóstica & Point of Care", "Genômica & Medicina de Precisão", "Cannabis Medicinal", "Educação e Capacitação", "Seguros & Benefícios", "Gestão & Serviços", "Fintech", "Saúde da Mulher", "Pesquisa Clínica", "Longevidade", "Operadoras e Saúde Suplementar", "Promoção da Saúde", "Outro"];
    const icons = `<ul class="ds-icons">${segNames.map((n, i) => `<li title="${n}">${ic(`seg-${String(i + 1).padStart(2, "0")}.svg`, i === 15 ? 20 : 16, i === 15 ? 20 : 16, n)}</li>`).join("")}</ul>`;

    return `<div class="ds-panel">
      ${card("Campos de formulário · Estados", fields, true)}
      ${card("Cores", colors, true)}
      ${card("Cards de seleção · Nível de maturidade", selectors, true)}
      ${card("Navegação", nav)}
      ${card("Botões e controles", controls)}
      ${card("Upload de arquivos", uploads)}
      ${card("Status da candidatura", timeline)}
      ${card("Ícones · Segmentos de atuação", icons, true)}
    </div>`;
  };

  const researchBlock = (b) => {
    const head = `${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ""}${b.title ? `<h2>${esc(b.title)}</h2>` : ""}${b.intro ? `<p class="research-intro">${esc(b.intro)}${b.introStrong ? ` <strong>${esc(b.introStrong)}</strong>` : ""}</p>` : ""}${b.source ? `<p class="research-source">Fonte: ${esc(b.source)}</p>` : ""}`;
    let body = "";
    if (b.type === "designSystem") {
      body = designSystem();
    } else if (b.type === "chart") {
      const max = Math.max(...b.bars.map((x) => x.value));
      body = `<figure class="research-chart">${b.chartTitle ? `<figcaption><strong>${esc(b.chartTitle)}</strong>${b.chartSource ? `<span>Fontes: ${esc(b.chartSource)}</span>` : ""}</figcaption>` : ""}<ul>${b.bars.map((x, i) => `<li><span class="research-bar-label">${esc(x.label)}</span><span class="research-bar-track"><span class="research-bar" style="width:${(x.value / max) * 100}%;--i:${i}"></span></span><span class="research-bar-value">~${x.value}%</span></li>`).join("")}</ul></figure>`;
    } else if (b.type === "cards") {
      body = `<div class="research-cards">${b.cards.map((c) => `<article class="research-card" data-tone="${tone(c.tone)}"><h3>${esc(c.title)}</h3>${c.text ? `<p>${esc(c.text)}</p>` : ""}${c.items ? list(c.items) : ""}${c.source ? `<p class="research-source">Fonte: ${esc(c.source)}</p>` : ""}</article>`).join("")}</div>`;
    } else if (b.type === "image") {
      body = `<figure class="research-image">${zoomable(b.image || {})}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`;
    } else if (b.type === "personas") {
      body = `<div class="research-personas">${b.personas.map((p) => `<article class="research-persona">
        <header>${safeUrl(p.photo?.url) ? `<img src="${safeUrl(p.photo.url)}" alt="" width="200" height="200" loading="lazy">` : ""}<div><h3>${esc(p.name)}</h3><p>${esc(p.nickname)}</p></div>${p.plan ? `<span class="research-pill"${p.planTone ? ` data-plan="${esc(p.planTone)}"` : ""}>${esc(p.plan)}</span>` : ""}</header>
        <div class="research-persona-story"><p>${esc(p.bio)}</p>${p.quote ? `<blockquote><p>${esc(p.quote)}</p><cite>${esc(p.quoteSource || "")}</cite></blockquote>` : ""}</div>
        <div class="research-cards research-cards--persona">
          <section class="research-card" data-tone="green"><h4>Forças de atração</h4>${list(p.forces)}</section>
          <section class="research-card" data-tone="pink"><h4>Problemas que afastam</h4>${list(p.problems)}</section>
          <section class="research-card" data-tone="blue"><h4>Job To Be Done</h4><p>${esc(p.jtbd)}</p></section>
        </div></article>`).join("")}</div>`;
    } else if (b.type === "flow") {
      const icons = {
        laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/><circle cx="12" cy="10.5" r="3"/><path d="M9 10.5h6M12 7.5c1 1 1 5 0 6M12 7.5c-1 1-1 5 0 6"/>',
        form: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/><path d="M14 3l4 4v5"/><path d="M8 9h6M8 13h6M8 17h3"/><circle cx="17.5" cy="17.5" r="3.5"/><path d="M17.5 15.8v3.4M15.8 17.5h3.4"/>',
        database: '<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13"/><path d="M5 11.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
        monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
        check: '<path d="M6 12.5l4 4 8-9"/>', x: '<path d="M7 7l10 10M17 7L7 17"/>',
      };
      const svg = (n) => icons[n] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>` : "";
      const t = (v) => esc(v).replace(/e-mail/g, "e&#8209;mail"); // keep "e-mail" from breaking at the hyphen
      const node = (n) => {
        if (n.kind === "step") return `<div class="flow-step">${n.icon ? `<span class="flow-icon">${svg(n.icon)}</span>` : ""}<strong>${t(n.title)}</strong>${n.text ? `<span>${t(n.text)}</span>` : ""}</div>`;
        if (n.kind === "box") return `<div class="flow-box"><strong>${t(n.title)}</strong>${n.text ? `<span>${t(n.text)}</span>` : ""}</div>`;
        if (n.kind === "pill") return `<div class="flow-pill flow-pill--${esc(n.tone || "dark")}">${t(n.label)}</div>`;
        if (n.kind === "result") return `<div class="flow-result"><strong>${esc(n.value)}</strong><span>${t(n.label)}</span></div>`;
        if (n.kind === "outcomes") return `<div class="flow-outcomes">${n.items.map((o) => `<div class="flow-outcome flow-outcome--${esc(o.tone)}"><span class="flow-outcome-icon">${svg(o.icon)}</span><span>${esc(o.label)}</span></div>`).join("")}</div>`;
        if (n.kind === "fork") {
          // Question that splits into side-by-side branches which then merge back into one path
          return `<div class="flow-fork"><div class="flow-diamond"><span>${t(n.label)}</span></div><span class="flow-fork-split" aria-hidden="true"></span><div class="flow-fork-branches">${n.branches.map((br) => `<div class="flow-fork-branch flow-lane--${esc(br.tone)}"><span class="flow-lane-label">${esc(br.label)}</span>${(br.steps || []).length ? br.steps.map(node).join('<span class="flow-arrow" aria-hidden="true"></span>') : `<span class="flow-fork-skip">${t(br.note || "segue direto")}</span>`}</div>`).join("")}</div><span class="flow-fork-merge" aria-hidden="true"></span></div>`;
        }
        if (n.kind === "decision") {
          // Lanes share one column grid so matching steps line up; shorter lanes start with a dashed skip line
          const max = Math.max(...n.branches.map((br) => br.steps.length));
          const tpl = Array(max).fill("minmax(0, 1fr)").join(" 24px ");
          return `<div class="flow-decision"><div class="flow-diamond"><span>${t(n.label)}</span></div><div class="flow-lanes" style="--lane-cols: ${tpl}">${n.branches.map((br) => {
            const pad = max - br.steps.length;
            return `<div class="flow-lane flow-lane--${esc(br.tone)}"><span class="flow-lane-label">${esc(br.label)}</span><div class="flow-lane-steps">${pad ? `<span class="flow-skip" style="grid-column: span ${pad * 2}" aria-hidden="true"></span>` : ""}${br.steps.map(node).join('<span class="flow-arrow" aria-hidden="true"></span>')}</div></div>`;
          }).join("")}</div></div>`;
        }
        return "";
      };
      body = `<div class="flow flow--${esc(b.variant || "linear")}" role="img" aria-label="${esc(b.summary || b.title || "Fluxograma")}">${b.nodes.map(node).join('<span class="flow-arrow" aria-hidden="true"></span>')}</div>`;
    } else if (b.type === "table") {
      body = `<div class="research-table" role="table"><div class="research-table-row research-table-head" role="row">${b.columns.map((c) => `<span role="columnheader">${esc(c)}</span>`).join("")}</div>${b.rows.map((r) => `<div class="research-table-row" role="row"><div role="cell" data-label="${esc(b.columns[0])}"><strong>${esc(r.title)}</strong><p>${esc(r.text)}</p></div>${r.cells.map((cell, i) => `<div role="cell" data-label="${esc(b.columns[i + 1])}">${list(cell)}</div>`).join("")}</div>`).join("")}</div>`;
    }
    return `<section class="research-block research-block--${esc(b.type)}">${head}${body}</section>`;
  };

  const casePage = (c) => {
    const personasLayout = c.layout === "personas";
    const gallery = c.gallery || [];
    // personaCount lets a case keep the screen grid without persona cards (0 = no personas)
    const nPersonas = personasLayout ? Math.max(0, Math.min(3, Number.isFinite(+c.personaCount) ? +c.personaCount : 3)) : 0;
    const personas = gallery.slice(0, nPersonas);
    const features = personasLayout ? gallery.slice(nPersonas) : [];
    const stream = personasLayout ? `
      ${personas.length ? `<div class="bevents-personas">${personas.map((it) => {
        const [name, role] = (it.caption || it.alt || "").split(" — ");
        return `<article>${zoomable({ ...it.image, alt: it.alt })}<h3>${esc(name)}</h3>${role ? `<span>${esc(role)}</span>` : ""}${it.description ? `<p>${esc(it.description)}</p>` : ""}</article>`;
      }).join("")}</div>` : ""}
      ${features.length ? `<div class="bevents-feature-gallery">
        <div class="bevents-gallery-heading"><p class="eyebrow">${esc(c.galleryEyebrow || "A experiência")}</p><h2>${esc(c.galleryTitle || "Do primeiro contato à conversa contínua")}</h2></div>
        <div class="bevents-feature-grid">${features.map((it) => `<figure><div>${zoomable({ ...it.image, alt: it.alt })}</div><figcaption>${it.caption ? `<h3>${esc(it.caption)}</h3>` : ""}${it.description ? `<p>${esc(it.description)}</p>` : ""}</figcaption></figure>`).join("")}</div>
      </div>` : ""}` : gallery.map((it) => `<figure>${zoomable({ ...it.image, alt: it.alt })}${it.caption ? `<figcaption>${esc(it.caption)}</figcaption>` : ""}</figure>`).join("");
    // Closing call to action (e.g. download the app), with its art beside the text
    const cta = (() => {
      const k = c.cta; if (!k || !k.title) return "";
      const href = /^https:\/\/[^\s"'<>]+$/.test(k.buttonUrl || "") ? k.buttonUrl : "";
      return `<section class="case-cta page-shell">
        <div class="case-cta-copy">
          <h2>${esc(k.title)}</h2>
          ${k.text ? `<p>${esc(k.text)}</p>` : ""}
          ${k.credit ? `<p class="case-cta-credit">${esc(k.credit)}</p>` : ""}
          ${href ? `<a class="button button--dark" href="${esc(href)}" target="_blank" rel="noreferrer">${esc(k.buttonLabel || "Saiba mais")}</a>` : ""}
        </div>
        ${safeUrl(k.image?.url) ? `<div class="case-cta-art">${zoomable({ ...k.image, alt: k.image.alt || k.title })}</div>` : ""}
      </section>`;
    })();
    const draftBar = c.status !== "published" ? `<div class="draft-bar page-shell">Rascunho: só quem edita o portfólio vê este case. <a href="#admin">Voltar ao painel</a></div>` : "";
    return `
      ${header()}
      ${draftBar}
      <main data-case="${esc(c.slug)}">
        <section class="case-hero page-shell">
          <p class="eyebrow">${esc(c.dateLabel)}</p><h1>${esc(c.title)}</h1><p class="case-subtitle">${esc(c.subtitle)}</p>
          <div class="case-hero-cover">${zoomable(c.cover || {}, true)}${safeUrl(c.badge?.url) ? (() => { const img = `<img src="${safeUrl(c.badge.url)}" alt="${esc(c.badge.alt || "")}" width="464" height="464">`; return /^https:\/\//.test(c.badge.href || "") ? `<a class="case-badge" href="${esc(c.badge.href)}" target="_blank" rel="noreferrer">${img}</a>` : `<span class="case-badge">${img}</span>`; })() : ""}</div>
          ${tagsHtml(c.tags, true)}
        </section>
        ${(() => {
          // Sections can carry media shown right after their text, so a case can tell its story in order
          const article = (s) => `<article class="case-text"><h2>${esc(s.title)}</h2><div>${(s.paragraphs || []).map((p) => `<p>${rich(p)}</p>`).join("")}</div></article>`;
          const media = (m) => m.block ? researchBlock(m.block) : `<figure class="case-inline-figure">${zoomable({ ...m.image, alt: m.alt || m.image?.alt })}${m.caption ? `<figcaption>${m.label ? `<strong>${esc(m.label)}</strong> ` : ""}${esc(m.caption)}</figcaption>` : ""}</figure>`;
          let html = "", buf = "", first = true;
          const flush = (cls) => { if (buf) { html += `<section class="case-copy page-shell ${cls}">${buf}</section>`; buf = ""; } };
          for (const s of c.sections || []) {
            buf += article(s);
            if ((s.media || []).length) {
              flush(first ? "case-copy--before-media" : "case-copy--between-media");
              html += `<div class="case-inline-media page-shell">${s.media.map(media).join("")}</div>`;
              first = false;
            }
          }
          flush(first ? "" : "case-copy--after-media");
          return html;
        })()}
        ${c.result ? `<section class="case-result page-shell"><p class="eyebrow">Resultado</p><p>${esc(c.result)}</p></section>` : ""}
        ${(c.research || []).length ? `<div class="case-research page-shell">${c.research.map(researchBlock).join("")}</div>` : ""}
        <section class="case-image-stream page-shell ${personasLayout ? "case-image-stream--bevents" : ""}">${stream}</section>
        ${cta}
        ${caseNav(c)}
        ${contact({ compact: true, small: personasLayout })}
      </main>`;
  };

  const notFound = () => `${header()}<main class="not-found page-shell"><p class="eyebrow">Erro 404</p><h1>Página não encontrada</h1><a class="button button--dark" href="#home">Voltar para a home</a></main>`;

  // ---------- CMS: list ----------
  const statusPill = (c) => c.status === "published" ? '<span class="pill pill--pub">Publicado</span>' : '<span class="pill pill--draft">Rascunho</span>';

  const adminList = () => {
    const cs = allCases();
    const usingFallback = !(state.dbCases && state.dbCases.length);
    return `
      ${header()}
      <main class="cms page-shell">
        <div class="cms-head">
          <div><p class="eyebrow">Portfólio</p><h1>Cases</h1><p class="cms-sub">Crie, organize e publique os cases exibidos no portfólio. A ordem aqui é a ordem do site.</p></div>
          <button class="button button--dark" type="button" data-act="new">Novo case</button>
        </div>
        ${state.notice ? `<p class="cms-notice" role="status">${esc(state.notice)}</p>` : ""}
        ${state.dbStatus === "offline" ? '<p class="cms-notice cms-notice--warn">Não foi possível conectar ao banco de dados ainda. As mudanças podem não ser salvas.</p>' : ""}
        ${usingFallback && state.dbStatus === "ready" ? '<p class="cms-notice cms-notice--warn">O banco de dados está vazio: o site mostra a cópia original dos cases. Crie um case ou peça para o Claude importar os atuais.</p>' : ""}
        <ol class="cms-list">
          ${cs.map((c, i) => `
            <li class="cms-row">
              <div class="cms-thumb">${safeUrl(c.cover?.url) ? `<img src="${safeUrl(c.cover.url)}" alt="">` : ""}</div>
              <div class="cms-info">
                <strong>${esc(c.title) || "Sem título"}</strong>
                <span>${esc(c.year)} · /${esc(c.slug)}</span>
                <div class="cms-pills">${statusPill(c)}${c.featured === false ? '<span class="pill">Oculto da home</span>' : ""}</div>
              </div>
              <div class="cms-actions">
                <button type="button" class="cms-icon" data-act="up" data-id="${esc(c.id)}" ${i === 0 || usingFallback ? "disabled" : ""} aria-label="Mover para cima">↑</button>
                <button type="button" class="cms-icon" data-act="down" data-id="${esc(c.id)}" ${i === cs.length - 1 || usingFallback ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
                <a class="button button--outline button--sm" href="${caseHref(c)}">Ver</a>
                <button type="button" class="button button--outline button--sm" data-act="edit" data-id="${esc(c.id)}" ${usingFallback ? "disabled" : ""}>Editar</button>
              </div>
            </li>`).join("")}
        </ol>
      </main>`;
  };

  // ---------- CMS: editor ----------
  const field = (label, name, value, { textarea = false, hint = "", required = false, rows = 3 } = {}) => `
    <label class="f"><span class="f-label">${label}${required ? " *" : ""}</span>
      ${textarea ? `<textarea data-f="${name}" rows="${rows}">${esc(value)}</textarea>` : `<input data-f="${name}" value="${esc(value)}">`}
      ${hint ? `<small>${hint}</small>` : ""}
    </label>`;

  const imgPicker = (img, path, label) => `
    <div class="img-pick">
      <div class="img-pick-prev">${safeUrl(img?.url) ? `<img src="${safeUrl(img.url)}" alt="">` : "<span>Sem imagem</span>"}</div>
      <div class="img-pick-side">
        <span class="f-label">${label}</span>
        <label class="button button--outline button--sm file-btn">${safeUrl(img?.url) ? "Trocar imagem" : "Enviar imagem"}<input type="file" accept="image/*" data-upload="${path}" hidden></label>
      </div>
    </div>`;

  const moveBtns = (list, i, kind) => `
    <button type="button" class="cms-icon" data-act="mv" data-kind="${kind}" data-i="${i}" data-d="-1" ${i === 0 ? "disabled" : ""} aria-label="Mover para cima">↑</button>
    <button type="button" class="cms-icon" data-act="mv" data-kind="${kind}" data-i="${i}" data-d="1" ${i === list.length - 1 ? "disabled" : ""} aria-label="Mover para baixo">↓</button>
    <button type="button" class="cms-icon cms-icon--del" data-act="rm" data-kind="${kind}" data-i="${i}" aria-label="Remover">×</button>`;

  const adminEdit = () => {
    const d = state.editing;
    return `
      ${header()}
      <main class="cms page-shell">
        <div class="cms-head cms-head--sticky">
          <div><a class="cms-back" href="#admin" data-act="back">← Cases</a><h1>${esc(d.title) || "Novo case"}</h1></div>
          <div class="cms-head-actions">
            <span class="cms-save-state">${state.saving ? "Salvando…" : state.dirty ? "Alterações não salvas" : "Tudo salvo"}</span>
            ${d.id ? `<a class="button button--outline" href="${caseHref(d)}" data-act="preview">Ver case</a>` : ""}
            <button class="button button--dark" type="button" data-act="save" ${state.saving ? "disabled" : ""}>Salvar</button>
          </div>
        </div>
        ${state.notice ? `<p class="cms-notice" role="status">${esc(state.notice)}</p>` : ""}
        <div class="cms-grid">
          <div class="cms-main">
            <section class="cms-card">
              <h2>Informações</h2>
              ${field("Título", "title", d.title, { required: true })}
              ${field("URL", "slug", d.slug, { hint: "Endereço do case no site, ex.: bevents. Gerado a partir do título se ficar vazio." })}
              <div class="f-row">${field("Ano", "year", d.year, { required: true })}${field("Data exibida no case", "dateLabel", d.dateLabel, { required: true, hint: "Ex.: Janeiro — 2026" })}</div>
              ${field("Resumo do card", "summary", d.summary, { textarea: true, required: true })}
              ${field("Subtítulo do case", "subtitle", d.subtitle, { textarea: true, required: true })}
              ${imgPicker(d.cover, "cover", "Imagem de capa *")}
              ${field("Texto alternativo da capa", "cover.alt", d.cover?.alt)}
              ${imgPicker(d.cardImage, "cardImage", "Imagem do card (home e portfólio, quadrada)")}
              ${safeUrl(d.cardImage?.url) ? '<button type="button" class="link-btn" data-act="clear-card">Remover imagem do card (usar a capa)</button>' : '<small class="cms-empty">Opcional. Sem ela, o card usa a imagem de capa recortada.</small>'}
            </section>

            <section class="cms-card">
              <div class="cms-card-head"><h2>Tags</h2><button type="button" class="button button--outline button--sm" data-act="add" data-kind="tags">Adicionar tag</button></div>
              ${(d.tags || []).length ? "" : '<p class="cms-empty">Nenhuma tag.</p>'}
              ${(d.tags || []).map((t, i) => `
                <div class="cms-item cms-item--inline">
                  <input data-f="tags.${i}.label" value="${esc(t.label)}" placeholder="Texto" aria-label="Texto da tag">
                  <select data-f="tags.${i}.tone" aria-label="Cor">${TONES.map(([k, l]) => `<option value="${k}" ${tone(t.tone) === k ? "selected" : ""}>${l}</option>`).join("")}</select>
                  <span class="case-tags"><li data-tone="${tone(t.tone)}">${esc(t.label) || "Prévia"}</li></span>
                  <div class="cms-item-actions">${moveBtns(d.tags, i, "tags")}</div>
                </div>`).join("")}
            </section>

            <section class="cms-card">
              <div class="cms-card-head"><h2>Seções de texto</h2><button type="button" class="button button--outline button--sm" data-act="add" data-kind="sections">Adicionar seção</button></div>
              ${(d.sections || []).map((s, i) => `
                <div class="cms-item">
                  <div class="cms-item-top"><span class="cms-item-n">Seção ${i + 1}</span><div class="cms-item-actions">${moveBtns(d.sections, i, "sections")}</div></div>
                  ${field("Título da seção", `sections.${i}.title`, s.title)}
                  ${(s.paragraphs || []).map((p, j) => `
                    <div class="cms-para">
                      <textarea data-f="sections.${i}.paragraphs.${j}" rows="3" aria-label="Parágrafo ${j + 1}">${esc(p)}</textarea>
                      <div class="cms-item-actions">${moveBtns(s.paragraphs, j, `sections.${i}.paragraphs`)}</div>
                    </div>`).join("")}
                  <button type="button" class="link-btn" data-act="add" data-kind="sections.${i}.paragraphs">+ Adicionar parágrafo</button>
                  <small class="cms-hint">Use **asteriscos duplos** em volta de um trecho para deixá-lo em negrito.</small>
                </div>`).join("")}
            </section>

            <section class="cms-card">
              <h2>Resultado em destaque</h2>
              ${field("Frase de resultado (opcional)", "result", d.result, { textarea: true, hint: "Aparece grande e centralizada depois dos textos." })}
            </section>

            <section class="cms-card">
              <div class="cms-card-head"><h2>Galeria</h2>
                <label class="button button--outline button--sm file-btn">Adicionar imagens<input type="file" accept="image/*" multiple data-upload="gallery" hidden></label>
              </div>
              ${d.layout === "personas" ? '<p class="cms-hint">Layout com personas: as 3 primeiras imagens viram cards de persona (legenda no formato "Nome — Papel"); as demais formam a grade de telas.</p>' : ""}
              ${(d.gallery || []).length ? "" : '<p class="cms-empty">Nenhuma imagem na galeria.</p>'}
              ${(d.gallery || []).map((g, i) => `
                <div class="cms-item cms-gal">
                  <div class="cms-gal-prev">${safeUrl(g.image?.url) ? `<img src="${safeUrl(g.image.url)}" alt="">` : ""}</div>
                  <div class="cms-gal-fields">
                    <div class="cms-item-top"><span class="cms-item-n">Imagem ${i + 1}${d.layout === "personas" && i < (Number.isFinite(+d.personaCount) ? +d.personaCount : 3) ? " · persona" : ""}</span><div class="cms-item-actions">${moveBtns(d.gallery, i, "gallery")}</div></div>
                    ${field("Texto alternativo", `gallery.${i}.alt`, g.alt, { required: true })}
                    ${field("Legenda (opcional)", `gallery.${i}.caption`, g.caption)}
                    ${field("Descrição (opcional)", `gallery.${i}.description`, g.description, { textarea: true, rows: 2 })}
                  </div>
                </div>`).join("")}
            </section>
          </div>

          <aside class="cms-side">
            <section class="cms-card">
              <h2>Publicação</h2>
              <label class="f"><span class="f-label">Status</span>
                <select data-f="status"><option value="draft" ${d.status !== "published" ? "selected" : ""}>Rascunho</option><option value="published" ${d.status === "published" ? "selected" : ""}>Publicado</option></select>
              </label>
              <label class="check"><input type="checkbox" data-f="featured" ${d.featured !== false ? "checked" : ""}> Exibir na home e no portfólio</label>
              <label class="f"><span class="f-label">Layout da galeria</span>
                <select data-f="layout"><option value="padrao" ${d.layout !== "personas" ? "selected" : ""}>Imagens em sequência</option><option value="personas" ${d.layout === "personas" ? "selected" : ""}>Personas + grade de telas</option></select>
              </label>
              ${d.layout === "personas" ? field("Chamada da grade", "galleryEyebrow", d.galleryEyebrow ?? "A experiência") + field("Título da grade", "galleryTitle", d.galleryTitle ?? "Do primeiro contato à conversa contínua") : ""}
              ${field("URL antiga (opcional)", "legacyPath", d.legacyPath, { hint: "Mantém links já divulgados, como /bevents." })}
            </section>
            ${d.id ? `<section class="cms-card cms-danger">
              <h2>Excluir case</h2>
              ${state.confirmDelete ? `<p>Tem certeza? O case some do site e não dá para desfazer.</p><div class="cms-row-btns"><button type="button" class="button button--danger button--sm" data-act="delete-yes">Excluir</button><button type="button" class="button button--outline button--sm" data-act="delete-no">Cancelar</button></div>` : `<button type="button" class="button button--outline button--sm" data-act="delete">Excluir este case</button>`}
            </section>` : ""}
          </aside>
        </div>
      </main>`;
  };

  // path helpers for the draft object
  const getAt = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  const setAt = (obj, path, val) => {
    const ks = path.split("."); let o = obj;
    ks.slice(0, -1).forEach((k, i) => { if (o[k] == null) o[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[k]; });
    o[ks[ks.length - 1]] = val;
  };

  const blankCase = () => ({
    title: "", slug: "", year: String(new Date().getFullYear()), dateLabel: "", summary: "", subtitle: "",
    cover: null, tags: [], sections: [{ title: "Contexto", paragraphs: [""] }, { title: "Problema", paragraphs: [""] }, { title: "Solução", paragraphs: [""] }],
    result: "", gallery: [], status: "draft", featured: true, layout: "padrao", legacyPath: "",
  });

  // ---------- image upload ----------
  const loadImg = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
  const prepareImage = async (file) => {
    const objUrl = URL.createObjectURL(file);
    try {
      const im = await loadImg(objUrl);
      let w = im.naturalWidth, h = im.naturalHeight, blob = file;
      const MAX = 2400;
      if (!/svg|gif/.test(file.type) && (Math.max(w, h) > MAX || file.size > 2.5e6)) {
        const s = Math.min(1, MAX / Math.max(w, h));
        const c = document.createElement("canvas"); c.width = Math.round(w * s); c.height = Math.round(h * s);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        blob = await new Promise((r) => c.toBlob(r, "image/webp", 0.85)) || file;
        w = c.width; h = c.height;
      }
      return { blob, width: w, height: h };
    } finally { URL.revokeObjectURL(objUrl); }
  };
  const uploadImage = async (file) => {
    const { blob, width, height } = await prepareImage(file);
    const r = await state.assets.upload(blob);
    return { url: "/_blob/" + r.id, assetId: r.id, width, height };
  };

  // ---------- CMS actions ----------
  const setNotice = (msg) => { state.notice = msg; };
  const markDirty = () => { state.dirty = true; const el = app.querySelector(".cms-save-state"); if (el) el.textContent = "Alterações não salvas"; };

  const validate = (d) => {
    const miss = [];
    if (!d.title.trim()) miss.push("título");
    if (!String(d.year).trim()) miss.push("ano");
    if (!d.dateLabel.trim()) miss.push("data exibida");
    if (!d.summary.trim()) miss.push("resumo");
    if (!d.subtitle.trim()) miss.push("subtítulo");
    if (!safeUrl(d.cover?.url)) miss.push("imagem de capa");
    return miss;
  };

  const cleanForSave = (d) => {
    const out = clone(d);
    delete out.id;
    out.slug = slugify(out.slug || out.title);
    out.tags = (out.tags || []).filter((t) => t.label?.trim()).map((t) => ({ label: t.label.trim(), tone: tone(t.tone) }));
    out.sections = (out.sections || []).map((s) => ({ title: (s.title || "").trim(), paragraphs: (s.paragraphs || []).map((p) => p.trim()).filter(Boolean), ...(Array.isArray(s.media) && s.media.length ? { media: s.media } : {}) })).filter((s) => s.title || s.paragraphs.length);
    out.gallery = (out.gallery || []).filter((g) => safeUrl(g.image?.url)).map((g) => ({ image: g.image, alt: (g.alt || "").trim() || "Tela do projeto", caption: (g.caption || "").trim() || null, description: (g.description || "").trim() || null }));
    out.result = (out.result || "").trim() || null;
    out.legacyPath = (out.legacyPath || "").trim() || null;
    out.updatedAt = new Date().toISOString();
    return out;
  };

  const save = async () => {
    const d = state.editing;
    const miss = validate(d);
    if (miss.length) { setNotice("Falta preencher: " + miss.join(", ") + "."); render(); return; }
    const data = cleanForSave(d);
    const clash = allCases().find((c) => c.slug === data.slug && c.id !== d.id);
    if (clash) { setNotice(`Já existe um case com a URL "${data.slug}". Escolha outra.`); render(); return; }
    let id = d.id;
    if (!id) {
      id = data.slug; let n = 2;
      while ((state.dbCases || []).some((c) => c.id === id)) id = `${data.slug}-${n++}`;
      data.order = Math.max(-1, ...(state.dbCases || []).map((c) => c.order ?? 0)) + 1;
    } else data.order = d.order ?? 0;
    state.saving = true; render();
    try {
      await state.db.doc(`cases/${id}`).set(data);
      state.editing = { ...clone(data), id };
      state.dirty = false;
      setNotice(data.status === "published" ? "Salvo e publicado." : "Salvo como rascunho.");
    } catch (e) {
      setNotice(e?.code === "invalid_argument" ? "Você não tem permissão para salvar, ou o case ficou grande demais." : "Não foi possível salvar agora. Tente de novo em instantes.");
    }
    state.saving = false; render();
  };

  const moveCase = async (id, dir) => {
    const cs = allCases(); const i = cs.findIndex((c) => c.id === id); const j = i + dir;
    if (i < 0 || j < 0 || j >= cs.length) return;
    try {
      // re-number everything so orders are unique, then swap the two
      const order = cs.map((c) => c.id); [order[i], order[j]] = [order[j], order[i]];
      for (let k = 0; k < order.length; k++) {
        const c = cs.find((x) => x.id === order[k]);
        if (c.order !== k) await state.db.doc(`cases/${c.id}`).update({ order: k });
      }
    } catch { setNotice("Não foi possível reordenar agora."); render(); }
  };

  const del = async () => {
    const id = state.editing?.id; if (!id) return;
    try {
      await state.db.doc(`cases/${id}`).delete();
      state.editing = null; state.dirty = false; state.confirmDelete = false;
      setNotice("Case excluído."); location.hash = "#admin"; render();
    } catch { setNotice("Não foi possível excluir agora."); render(); }
  };

  app.addEventListener("input", (e) => {
    const f = e.target.dataset?.f; if (!f || !state.editing) return;
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setAt(state.editing, f, val);
    markDirty();
    if (f === "title") { const h = app.querySelector(".cms-head h1"); if (h) h.textContent = val || "Novo case"; }
    if (/^tags\.\d+\.label$/.test(f)) { const li = e.target.parentElement.querySelector(".case-tags li"); if (li) li.textContent = val || "Prévia"; }
  });
  app.addEventListener("change", async (e) => {
    const f = e.target.dataset?.f;
    if (f && state.editing && (f === "layout" || f === "status" || /\.tone$/.test(f))) { render(); return; }
    const up = e.target.dataset?.upload; if (!up || !state.editing) return;
    const files = [...e.target.files]; if (!files.length) return;
    if (!state.assets) { setNotice("Envio de imagens indisponível nesta visualização."); render(); return; }
    setNotice(`Enviando ${files.length} imagem${files.length > 1 ? "ns" : ""}…`); render();
    try {
      for (const file of files) {
        const img = await uploadImage(file);
        if (up === "cardImage") state.editing.cardImage = { ...img, alt: "" };
        else if (up === "cover") state.editing.cover = { ...img, alt: state.editing.cover?.alt || `${state.editing.title} — imagem de capa` };
        else (state.editing.gallery ||= []).push({ image: img, alt: "Tela do projeto", caption: "", description: "" });
      }
      markDirty(); setNotice("Imagem enviada. Lembre de salvar.");
    } catch { setNotice("Não foi possível enviar a imagem. Use JPG, PNG ou WebP de até 20 MB."); }
    render();
  });

  app.addEventListener("click", async (e) => {
    const z = e.target.closest("[data-zoom]"); if (z) return openLightbox(zoomables[+z.dataset.zoom]);
    const b = e.target.closest("[data-act]"); if (!b) return;
    const act = b.dataset.act, d = state.editing;
    if (act === "new") { e.preventDefault(); state.editing = blankCase(); state.dirty = false; state.notice = ""; location.hash = "#admin-edit"; return; }
    if (act === "edit") { const c = (state.dbCases || []).find((x) => x.id === b.dataset.id); if (!c) return; state.editing = clone(c); state.dirty = false; state.notice = ""; state.confirmDelete = false; location.hash = "#admin-edit"; return; }
    if (act === "up" || act === "down") return moveCase(b.dataset.id, act === "up" ? -1 : 1);
    if ((act === "back" || act === "preview") && state.dirty) {
      e.preventDefault(); setNotice("Você tem alterações não salvas. Salve antes de sair, ou clique de novo para sair sem salvar."); state.dirty = false; render(); return;
    }
    if (!d) return;
    if (act === "save") return save();
    if (act === "clear-card") { d.cardImage = null; markDirty(); render(); return; }
    if (act === "delete") { state.confirmDelete = true; render(); return; }
    if (act === "delete-no") { state.confirmDelete = false; render(); return; }
    if (act === "delete-yes") return del();
    const kind = b.dataset.kind;
    if (act === "add") {
      const list = getAt(d, kind) || []; if (!getAt(d, kind)) setAt(d, kind, list);
      list.push(kind === "tags" ? { label: "", tone: "violet" } : kind === "sections" ? { title: "", paragraphs: [""] } : "");
      markDirty(); render(); return;
    }
    if (act === "mv" || act === "rm") {
      const list = getAt(d, kind), i = +b.dataset.i;
      if (act === "rm") list.splice(i, 1);
      else { const j = i + +b.dataset.d; [list[i], list[j]] = [list[j], list[i]]; }
      markDirty(); render();
    }
  });
  addEventListener("beforeunload", (e) => { if (state.dirty) { e.preventDefault(); e.returnValue = ""; } });

  // ---------- lightbox ----------
  const lightbox = document.getElementById("lightbox");
  let zoomed = false;
  // Lock the page behind the lightbox (position: fixed also stops iOS Safari from scrolling it)
  let lockedY = 0;
  const lockScroll = () => {
    lockedY = scrollY;
    const b = document.body.style;
    document.documentElement.style.overflow = "hidden";
    b.position = "fixed"; b.top = `-${lockedY}px`; b.left = "0"; b.right = "0"; b.width = "100%"; b.overflow = "hidden";
  };
  const unlockScroll = () => {
    const html = document.documentElement.style, b = document.body.style;
    html.overflow = ""; b.position = ""; b.top = ""; b.left = ""; b.right = ""; b.width = ""; b.overflow = "";
    const sb = html.scrollBehavior; html.scrollBehavior = "auto"; scrollTo(0, lockedY); html.scrollBehavior = sb;
  };
  function openLightbox(img) {
    if (!img) return;
    zoomed = false;
    lightbox.innerHTML = `
      <button class="lightbox-zoom" type="button" aria-label="Ampliar imagem" title="Ampliar">${icon("zoomIn")}</button>
      <button class="lightbox-close" type="button" aria-label="Fechar imagem ampliada" title="Fechar">${icon("close")}</button>
      <div class="lightbox-stage"><img src="${img.url}" alt="${esc(img.alt)}"></div>`;
    lightbox.hidden = false; lockScroll();
    lightbox.querySelector(".lightbox-close").focus();
  }
  const closeLightbox = () => { if (lightbox.hidden) return; lightbox.hidden = true; lightbox.innerHTML = ""; unlockScroll(); };
  const toggleZoom = () => {
    zoomed = !zoomed;
    lightbox.querySelector(".lightbox-stage img").classList.toggle("lightbox-image--zoomed", zoomed);
    const b = lightbox.querySelector(".lightbox-zoom");
    b.innerHTML = icon(zoomed ? "zoomOut" : "zoomIn");
    b.setAttribute("aria-label", zoomed ? "Reduzir imagem" : "Ampliar imagem"); b.title = zoomed ? "Reduzir" : "Ampliar";
  };
  lightbox.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox-zoom") || e.target.closest(".lightbox-stage img")) return toggleZoom();
    if (e.target.closest(".lightbox-close")) return closeLightbox();
    if (e.target.closest(".lightbox-stage")) return;
    closeLightbox();
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  const animateQuote = () => {
    const section = app.querySelector("[data-quote]");
    if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...section.querySelectorAll(".quote-word, .quote-attribution")];
    els.forEach((el) => (el.style.opacity = 0));
    const quoteObs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      els.forEach((el, i) => el.animate(
        [{ opacity: 0, transform: "translateY(28px)", filter: "blur(6px)" }, { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }],
        { duration: 620, delay: i * 55, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }));
      quoteObs.disconnect();
    }, { threshold: 0.35 });
    quoteObs.observe(section);
  };

  // ---------- home entrance animations ----------
  // Headlines rise word by word from behind a mask, the portrait wipes in, and the rest eases up as it scrolls into view.
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  let homeIntroAt = 0;
  const animateHome = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    homeIntroAt = Date.now();
    const splitWords = (el) => {
      if (!el) return [];
      const text = el.textContent.trim();
      el.setAttribute("aria-label", text);
      el.innerHTML = text.split(/\s+/).map((w) => `<span class="rv-mask" aria-hidden="true"><span class="rv-word">${esc(w)}</span></span>`).join(" ");
      return [...el.querySelectorAll(".rv-word")];
    };
    const run = (el, frames, { duration = 900, delay = 0 } = {}) => { el.classList.remove("rv-pending"); return el.animate(frames, { duration, delay, easing: EASE, fill: "backwards" }); };
    const rise = [{ transform: "translateY(110%)" }, { transform: "translateY(0)" }];
    const fadeUp = [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "translateY(0)" }];
    const wipe = [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }];
    const settle = [{ transform: "scale(1.22)" }, { transform: "scale(1)" }];
    [...app.querySelectorAll(".site-header > *")].forEach((el, i) => run(el, [{ opacity: 0, transform: "translateY(-12px)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 60 * i }));
    splitWords(app.querySelector(".home-editorial-profile h1")).forEach((w, i) => run(w, rise, { duration: 1100, delay: 150 + i * 90 }));
    splitWords(app.querySelector(".home-editorial-intro h2")).forEach((w, i) => run(w, rise, { duration: 1000, delay: 380 + i * 32 }));
    const portrait = app.querySelector(".home-editorial-portrait > .zoomable-image");
    if (portrait) { run(portrait, wipe, { duration: 1300, delay: 300 }); const im = portrait.querySelector("img"); if (im) run(im, settle, { duration: 1800, delay: 300 }); }
    [...app.querySelectorAll(".home-editorial-location, .home-editorial-description, .home-editorial-link, .home-editorial-links")].forEach((el, i) => run(el, fadeUp, { delay: 800 + i * 110 }));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      en.target._reveal?.();
    }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    const onView = (el, fn) => { if (!el) return; el._reveal = fn; io.observe(el); };
    const pending = (els) => els.forEach((el) => el && el.classList.add("rv-pending"));
    const principles = app.querySelector(".home-editorial-principles");
    if (principles) {
      const items = [principles.querySelector(".home-editorial-label"), ...principles.querySelectorAll("article")];
      pending(items);
      onView(principles, () => items.forEach((el, i) => el && run(el, fadeUp, { delay: i * 120 })));
    }
    // From the project cards down the page stays still
  };

  // ---------- router ----------
  let lastRoute = null, lastHtml = "";
  function render() {
    const route = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("?")[0].replace(/\/$/, "") || "home";
    const sameRoute = route === lastRoute;
    const y = scrollY;
    zoomables = [];
    let html, title = "Clarissa Cosenza";
    if (route === "home") html = home();
    else if (route === "portfolio") { html = header() + grid(true); title = "Portfólio — Clarissa Cosenza"; }
    else if (route === "about-me") { html = about(); title = "Sobre mim — Clarissa Cosenza"; }
    else if (route === "admin" || route === "admin-edit") {
      title = "Gerenciar cases — Clarissa Cosenza";
      if (!state.canEdit) html = `${header()}<main class="cms page-shell"><h1>Gerenciar cases</h1><p class="cms-sub">${state.dbStatus === "loading" ? "Carregando…" : "Este painel só aparece para quem pode editar o portfólio."}</p></main>`;
      else if (route === "admin-edit" && state.editing) html = adminEdit();
      else { if (route === "admin-edit") { location.hash = "#admin"; return; } state.editing = null; html = adminList(); }
    } else {
      const c = findCase(route);
      const visible = c && (c.status === "published" || state.canEdit);
      html = visible ? casePage(c) : notFound();
      if (visible) title = `${c.title} — Clarissa Cosenza`;
    }
    if (!sameRoute) closeLightbox();
    document.title = title;
    // A refresh that would draw the same page (e.g. the case list arriving from the database) leaves the DOM, and any running animation, alone
    if (sameRoute && html === lastHtml) return;
    app.innerHTML = html;
    lastHtml = html;
    watchVideos();
    scrollTo(0, sameRoute ? y : 0);
    if (!sameRoute) animateQuote();
    if (route === "home" && (!sameRoute || Date.now() - homeIntroAt < 2500)) animateHome();
    lastRoute = route;
  }
  // Screen recordings start from the beginning each time they come into view, and pause when they leave it
  let videoObserver = null;
  const watchVideos = () => {
    videoObserver?.disconnect();
    const vids = app.querySelectorAll("video[data-autoplay]");
    if (!vids.length) return;
    if (!("IntersectionObserver" in window)) { vids.forEach((v) => { v.autoplay = true; v.play?.().catch(() => {}); }); return; }
    videoObserver = new IntersectionObserver((entries) => entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.5 });
    vids.forEach((v) => videoObserver.observe(v));
  };
  addEventListener("hashchange", () => { if (!location.hash.startsWith("#admin")) { state.notice = ""; } render(); });
  render();

  // ---------- scroll to top ----------
  const toTop = document.getElementById("to-top");
  toTop.innerHTML = icon("arrowUp");
  const upd = () => { const v = scrollY > 140; toTop.classList.toggle("scroll-to-top--visible", v); toTop.tabIndex = v ? 0 : -1; };
  addEventListener("scroll", upd, { passive: true }); upd();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  // ---------- connect to the CMS ----------
  const editingNow = () => location.hash === "#admin-edit";
  (async () => {
    if (!window.claude?.use) { state.dbStatus = "offline"; return; }
    const [db, user, assets] = await Promise.all([claude.use("db"), claude.use("user"), claude.use("assets")]);
    state.assets = assets;
    state.canEdit = !!(user && (await user.canEdit()));
    if (!db) { state.dbStatus = "offline"; render(); return; }
    state.db = db;
    const timer = setTimeout(() => { if (state.dbStatus === "loading") { state.dbStatus = "offline"; if (!editingNow()) render(); } }, 10000);
    db.collection("cases").onSnapshot((snap) => {
      state.dbCases = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      if (!snap.metadata.fromCache) { clearTimeout(timer); state.dbStatus = "ready"; }
      if (!editingNow()) render();
    }, () => { clearTimeout(timer); state.dbStatus = "error"; if (!editingNow()) render(); });
    if (!editingNow()) render();
  })();
}
