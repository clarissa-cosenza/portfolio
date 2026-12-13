const g = (file, w, h, alt, caption = null, description = null) => ({ image: { url: `assets/ref/${file}`, width: w, height: h, alt }, alt, caption, description });
const chat = (file, caption, description) => g(file, 4000, 4000, "Tela da experiência de chat do B.Events", caption, description);
const tela = (file, w = 3840, h = 2160, caption = null) => g(file, w, h, "Tela do projeto", caption);

window.CASES = [
  {
    id: "bevents", slug: "bevents", title: "Chat do B.Events", year: "2026", dateLabel: "Janeiro — 2026",
    summary: "Uma experiência de networking contínuo para profissionais da saúde, conectando conversas individuais, grupos e recomendações por interesses em comum.",
    subtitle: "Projeto de interface de uma área de conversas, que podem ser a dois ou em grupos, dentro do aplicativo, voltada à comunidade da saúde.",
    cover: { url: "assets/ref/f0d49b4972cf76fa5a2889612c3a6eb02aa0390d.webp", width: 2000, height: 1390, alt: "Capa do case Chat do app B.Events" },
    tags: [{ label: "App mobile", tone: "blue" }, { label: "UX/UI Design", tone: "violet" }, { label: "Chat", tone: "pink" }, { label: "Matchmaking", tone: "amber" }],
    sections: [
      { title: "Contexto", paragraphs: [
        "O aplicativo foi desenvolvido pela Iniciativa fis para oferecer uma **experiência digital aos participantes de eventos voltados à saúde e inovação**, como fswk e rhf.",
        "A experiência reúne ingresso, programação, perfis, conexões entre participantes, transmissão, tradução e transcrição de painéis, além de acesso às gravações e resumos."] },
      { title: "Problema", paragraphs: [
        "Os stakeholders identificaram a **ausência de um espaço estruturado e permanente de interação entre usuários**. Isso limitava o engajamento contínuo, a construção de comunidade e a **retenção no longo prazo**."] },
      { title: "Proposta de valor", paragraphs: [
        "Ajudar profissionais da saúde a construírem **relacionamentos relevantes e duradouros**, por meio de conexões contextualizadas pelos eventos e por interesses em comum.",
        "O chat transforma conexões estabelecidas nos eventos em **oportunidades contínuas de interação**, com conversas individuais, grupos e sugestões de contatos geradas por matchmaking."] },
    ],
    result: null,
    cta: {
      title: "Baixe o app B.Events!",
      text: "Para mais informações, baixe o nosso app B.Events e tenha todos os eventos da Saúde na palma de sua mão.",
      credit: "Créditos à arte do app: Leonardo Cardarelli.",
      buttonLabel: "Baixar B.Events",
      buttonUrl: "https://apps.apple.com/br/app/b-events/id6743121542",
      image: { url: "assets/ref/bevents-download.webp", width: 1408, height: 828, alt: "Arte de divulgação: Baixe o nosso app B.Events — tenha todos os eventos da Saúde na sua mão" },
    },
    personaCount: 0,
    gallery: [
      chat("d0c4d7b076e4b14ac209716bf0b5428620790f28.webp", "Empty state — usuário sem conexões", "Sem conexões ainda, a tela sugere pessoas da comunidade para o usuário dar o primeiro passo."),
      chat("eb06b5e5ced8f40e944f75a19963b7070014968f.webp", "Empty state — usuário com conexões, mas sem conversas", "Quem já tem conexões, mas ainda não conversou, vê os contatos recentes com um atalho para puxar assunto."),
      chat("dd4c3dfe95c124bab47bd2263004df2b0bdb9e02.webp", "Lista de conversas", "Conversas individuais e em grupo ficam reunidas em uma única lista, com busca, filtros e destaque para mensagens não lidas."),
      chat("2c4312f0a4e5fabb339ca48d7e1f516933fd601a.webp", "Filtro por eventos", "Filtrar por eventos em comum ajuda a reencontrar conversas a partir do contexto em que as conexões surgiram."),
      chat("72028fc5d7d498f2ada2c45add79bd7fde2b9cd5.webp", "Leitor de QR Code", "Escanear o crachá transforma um encontro presencial no evento em uma conexão dentro do app."),
      chat("4e17596444ffe423dc386e51acc2896b1443437e.webp", "Conversa individual com perfil contextualizado", "Um card com cargo, empresa e eventos em comum abre a conversa e dá contexto sobre quem está do outro lado."),
      chat("67ae15008c146a4fcd69476968d72b626e9b1243.webp", "Dados do contato", "Conexões e grupos em comum ficam visíveis, reforçando os pontos de afinidade entre as pessoas."),
      chat("4566bd4624a0ee26b9f3aedf21826a569c68691b.webp", "Conexão bloqueada", "Mensagens só circulam entre conexões. Fora disso, a conversa fica bloqueada, com a opção de se conectar ou apagá-la."),
      chat("d8d05fecf6980d25ef3f820c181714a1bc312436.webp", "Criar uma nova conversa", "Para iniciar uma conversa, o usuário busca entre suas conexões, com as mais recentes em destaque e um índice alfabético."),
      chat("311baa9e67cdb4b4164a1312173080625dd164a1.webp", "Criar uma conversa em grupo", "Os membros escolhidos ficam visíveis no topo durante a criação do grupo, junto com o limite de participantes."),
      chat("bcbe40b7496dc9ea1090b6dfcc63c24c2ec4248e.webp", "Conversa em grupo", "O nome de quem enviou cada mensagem aparece em destaque, facilitando acompanhar quem disse o quê."),
      chat("f0503fffac078921b12ee5f1f115acee509f9f39.webp", "Citar mensagem no chat", "Citar uma mensagem deixa claro a que a resposta se refere, mesmo em grupos movimentados."),
      chat("c4eebafa45bb9990e5cc213520a4ef1e3caccfbb.webp", "Conversas em fio (threads)", "Respostas em fio abrem conversas paralelas sem interromper o fluxo principal do grupo."),
      chat("cd9edfa0fd80ef216ab99347f6ad36aa916f99e6.webp", "Respostas da conversa em fio", "Ao abrir o fio, todas as respostas aparecem reunidas a partir da mensagem original."),
      chat("ab01ee4b4d43876fd208cf8cb87069f04dc1caa0.webp", "Reações às mensagens", "Reações permitem responder com um toque e mostram quem reagiu com cada emoji."),
      chat("c785ac830769c60d78d00d1343d5f58a3ebe0627.webp", "Informações do grupo", "A tela do grupo reúne a lista de membros, a busca e os atalhos para editar o grupo ou adicionar pessoas."),
      chat("fbc277cfd0dd05deda3cba014ab169f983662b3c.webp", "Edição de grupo", "Nome e imagem do grupo podem ser alterados rapidamente, sem sair da tela de informações."),
      chat("9f550d6fe9806759c77045162013ee880b3a2797.webp", "Gerenciamento de membros do grupo", "Ao tocar em um membro, quem criou o grupo vê o perfil e pode compartilhar o contato ou removê-lo."),
    ],
  },
  {
    id: "ticket", slug: "ticket", title: "Fluxo de check-out — Bilheteria de ingressos", year: "2026", dateLabel: "Julho — 2026",
    summary: "Redesenho da etapa de identificação da bilheteria para eliminar decisões desnecessárias e reduzir barreiras durante a compra de ingressos.",
    subtitle: "Otimizando a experiência de compra e reduzindo barreiras na jornada de aquisição de ingressos.",
    cover: { url: "assets/ref/ticket-cover-wide.webp", width: 2400, height: 1091, alt: "Capa do case Fluxo de check-out — Bilheteria de ingressos" },
    cardImage: { url: "assets/ref/ticket-cover.webp", width: 3840, height: 3840, alt: "" },
    tags: [{ label: "Web", tone: "blue" }, { label: "UX/UI Design", tone: "violet" }, { label: "Checkout", tone: "green" }, { label: "Autenticação", tone: "teal" }],
    sections: [
      { title: "Contexto", paragraphs: [
        "A fswk é o **maior evento de inovação, criatividade, cultura e tendências da saúde da América Latina**. A aquisição de ingressos acontece por meio da plataforma Ticket FIS, na qual o usuário seleciona o tipo de ingresso desejado e, em seguida, precisa se identificar para dar continuidade à compra.",
        "Nessa etapa, são oferecidas duas possibilidades: acessar a conta existente por meio do BlueID ou criar um novo cadastro, informando e-mail, confirmação de e-mail, nome e sobrenome."] },
      { title: "Problema", paragraphs: [
        "Durante a análise desse fluxo, foi identificado um problema recorrente: **usuários que já possuem cadastro na plataforma acabam preenchendo novamente o formulário de criação de conta**. Como o sistema não permite avançar com um e-mail já registrado, essas pessoas encontram um **erro que interrompe o processo de compra**.",
        "Essa situação gera atrito em uma etapa essencial da jornada de aquisição de ingressos, podendo causar **frustração, abandono do fluxo e perda de conversões**."], media: [{"image": {"url": "assets/ref/18f8f2ce387019da7f7ad68294d39762ed977b2c.webp", "width": 3840, "height": 2160, "alt": "Fluxo anterior da etapa de identificação, com erro de conta já existente"}, "alt": "Fluxo anterior da etapa de identificação, com erro de conta já existente", "label": "O problema:", "caption": "no fluxo anterior, a pessoa precisava escolher entre entrar com o BlueID ou criar um cadastro. Quem já tinha conta e preenchia o formulário de novo recebia o erro “Já existe uma conta associada a este e-mail” e não conseguia avançar."}] },
      { title: "Solução", paragraphs: [
        "Para simplificar a etapa de identificação e reduzir os atritos no processo de compra, **reformulamos o fluxo a partir de uma única informação: o e-mail do comprador**.",
        "Em vez de solicitar que o usuário escolha entre acessar uma conta existente pelo BlueID ou criar um novo cadastro, a plataforma passou a **identificar automaticamente se aquele endereço de e-mail já está associado a uma conta**.",
        "Para usuários com BlueID, o sistema envia um **código de autenticação (OTP)**. Para novos usuários, são apresentados os campos necessários para a criação do cadastro e, em seguida, o endereço também é validado por código.",
        "Dessa forma, **unificamos os caminhos de identificação em uma única jornada**, tornando o processo mais simples, intuitivo e fluido."] },
      { title: "Resultados e aprendizados", paragraphs: [
        "Após a implementação da nova experiência, **deixamos de receber solicitações de suporte** relacionadas às dificuldades que motivaram a reformulação.",
        "O projeto reforçou a importância de **simplificar decisões ao longo da jornada**, antecipando necessidades do usuário e deixando que o próprio sistema assuma parte da complexidade do processo."] },
    ],
    result: null,
    research: [{"type": "flow", "eyebrow": "Fluxo de identificação", "title": "Um único caminho a partir do e-mail", "variant": "fork", "summary": "Fluxo: ingressos selecionados, informa o e-mail e o sistema verifica se já existe BlueID. Se sim, segue direto; se não, preenche o cadastro. Nos dois casos recebe um código OTP no e-mail informado, insere o código, tem a identidade validada e segue para o pagamento.", "nodes": [{"kind": "pill", "tone": "dark", "label": "Ingressos selecionados"}, {"kind": "box", "title": "Informa o e-mail"}, {"kind": "fork", "label": "Já possui BlueID?", "branches": [{"label": "Sim", "tone": "violet", "note": "Conta encontrada, segue direto"}, {"label": "Não", "tone": "teal", "steps": [{"kind": "box", "title": "Preenche o cadastro", "text": "Confirmação de e-mail, nome, sobrenome, empresa e cargo (opcional)"}]}]}, {"kind": "box", "title": "Recebe código OTP", "text": "no e-mail informado"}, {"kind": "box", "title": "Insere o código", "text": "de 4 dígitos (e cria a conta, se for novo)"}, {"kind": "pill", "tone": "lime", "label": "Identidade validada"}, {"kind": "pill", "tone": "dark", "label": "Pagamento"}]}],
    gallery: [
      tela("167364daf360674dfd1eb041ca1150524373a1eb.webp", 3840, 2160, "Solução: a identificação começa só pelo e-mail, e o sistema verifica se ele já pertence a uma conta."),
      tela("0facdf81b88fd426e6714e3cff511b13610d991c.webp", 3840, 2160, "Quem já tem BlueID só precisa inserir o código de 4 dígitos enviado por e-mail."),
      tela("28f82e975e4dc133b83952f64c3de506c7de0d32.webp", 3840, 2160, "Quem ainda não tem conta vê os campos de cadastro na mesma etapa, e o e-mail é validado por código em seguida."),
    ],
  },
  {
    id: "fluxo-startups", slug: "fluxo-startups", title: "Formulário de inscrição de startups em evento", year: "2025", dateLabel: "Dezembro — 2025",
    summary: "Fluxo integrado de candidatura e avaliação que centralizou inscrições, critérios de seleção e decisões da equipe responsável pela fswk26.",
    subtitle: "Desenvolvimento de uma experiência digital integrada para inscrição, recebimento e avaliação de candidaturas de startups interessadas em expor suas soluções na fswk26.",
    cover: { url: "assets/ref/aa602512aa8bd0d320ffc864116c7473a6df822c.webp", width: 3840, height: 2160, alt: "Capa do case Formulário de startups", crop: { x: 50, y: 20 } },
    cardImage: { url: "assets/ref/startups-card.webp", width: 3840, height: 3840, alt: "" },
    tags: [{ label: "Web", tone: "blue" }, { label: "Formulário", tone: "amber" }, { label: "Design system", tone: "pink" }, { label: "Ferramenta interna", tone: "teal" }],
    sections: [
      { title: "Contexto", paragraphs: [
        "Em dezembro de 2025, iniciei o desenvolvimento de um novo projeto para a fswk26, **um dos maiores eventos de inovação, criatividade e tendências da saúde da América Latina**.",
        "Uma das iniciativas do evento era abrir espaço para que startups pudessem apresentar suas soluções. Para isso, era necessário criar um **canal digital de inscrição** acessível pelo site da fswk.",
        "O formulário foi desenvolvido dentro da plataforma própria da empresa, permitindo que as **informações enviadas fossem centralizadas** e posteriormente acessadas pela equipe responsável pela seleção."] },
      { title: "Problema", paragraphs: [
        "Era necessário estruturar um processo de candidatura que permitisse **coletar todas as informações relevantes de maneira clara, organizada e padronizada**.",
        "O desafio estava em **transformar os critérios do processo seletivo em um formulário digital intuitivo**, que orientasse os candidatos e garantisse o recebimento das informações necessárias para uma avaliação consistente."] },
      { title: "Solução", paragraphs: [
        "A solução foi desenvolver um **formulário de inscrição integrado à plataforma interna da empresa**, conectando a experiência de candidatura ao processo de avaliação das startups.",
        "Cada inscrição enviada era **automaticamente disponibilizada na intranet**, onde os responsáveis podiam consultar as informações e registrar o aceite ou a recusa de cada candidatura.",
        "Essa integração **centralizou as etapas de inscrição e avaliação em um único ambiente**, evitando ferramentas externas e reduzindo a fragmentação operacional.",
        "Ao final do processo seletivo, **cerca de 220 startups foram aprovadas** e tiveram a oportunidade de expor suas soluções durante a fswk26."] },
    ],
    result: null,
    research: [{"type": "flow", "title": "Fluxograma do produto", "variant": "linear", "summary": "Fluxo: site da fswk, formulário de candidatura, banco de dados interno, avaliação na intranet com aceite ou recusa, resultando em 220 startups aprovadas.", "nodes": [{"kind": "step", "icon": "laptop", "title": "Site da fswk", "text": "Acesso ao formulário de inscrição"}, {"kind": "step", "icon": "form", "title": "Formulário de candidatura", "text": "Preenchimento e envio das informações"}, {"kind": "step", "icon": "database", "title": "Banco de dados interno", "text": "Registro da candidatura"}, {"kind": "step", "icon": "monitor", "title": "Intranet", "text": "Avaliação pela equipe responsável"}, {"kind": "outcomes", "items": [{"label": "Aceite", "tone": "green", "icon": "check"}, {"label": "Recusa", "tone": "pink", "icon": "x"}]}, {"kind": "result", "value": "220", "label": "startups aprovadas"}]}, {"type": "designSystem", "title": "Design system criado para o fluxo", "intro": "Padrões visuais, componentes e estados de interação dos formulários: campos, validações, upload de arquivos, botões, controles, cards de seleção e navegação, com consistência entre desktop e mobile."}],
    gallery: [
      { ...tela("startups-fluxo-1-informacoes-v2.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-1-informacoes-v2.webp", video: "assets/ref/startups-fluxo-1-informacoes-v2.mp4", width: 2200, height: 1238, alt: "Usuário enviando o logo e preenchendo nome e descrição da startup" }, alt: "Usuário enviando o logo e preenchendo nome e descrição da startup" },
      { ...tela("startups-fluxo-2-segmento.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-2-segmento.webp", video: "assets/ref/startups-fluxo-2-segmento.mp4", width: 2200, height: 1238, alt: "Usuário escolhendo o segmento de atuação Educação & Capacitação" }, alt: "Usuário escolhendo o segmento de atuação Educação & Capacitação" },
      { ...tela("startups-fluxo-3-solucao-v3.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-3-solucao-v3.webp", video: "assets/ref/startups-fluxo-3-solucao-v3.mp4", width: 2200, height: 1238, alt: "Usuário selecionando os temas da solução e digitando um novo tema" }, alt: "Usuário selecionando os temas da solução e digitando um novo tema" },
      { ...tela("startups-fluxo-4-tecnologia-v3.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-4-tecnologia-v3.webp", video: "assets/ref/startups-fluxo-4-tecnologia-v3.mp4", width: 2200, height: 1238, alt: "Usuário selecionando as tecnologias utilizadas e digitando uma nova" }, alt: "Usuário selecionando as tecnologias utilizadas e digitando uma nova" },
      { ...tela("startups-fluxo-5-maturidade-v2.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-5-maturidade-v2.webp", video: "assets/ref/startups-fluxo-5-maturidade-v2.mp4", width: 2200, height: 1238, alt: "Usuário escolhendo o nível de maturidade e enviando o pitch deck" }, alt: "Usuário escolhendo o nível de maturidade e enviando o pitch deck" },
      { ...tela("startups-fluxo-6-contatos-v3.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-6-contatos-v3.webp", video: "assets/ref/startups-fluxo-6-contatos-v3.mp4", width: 2200, height: 1238, alt: "Usuário preenchendo os contatos da empresa e do responsável" }, alt: "Usuário preenchendo os contatos da empresa e do responsável" },
      { ...tela("startups-fluxo-7-revisao-v3.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-7-revisao-v3.webp", video: "assets/ref/startups-fluxo-7-revisao-v3.mp4", width: 2200, height: 1238, alt: "Usuário editando as respostas na revisão, salvando e enviando a candidatura" }, alt: "Usuário editando as respostas na revisão, salvando e enviando a candidatura" },
      { ...tela("startups-fluxo-8-status.webp", 2200, 1238), image: { url: "assets/ref/startups-fluxo-8-status.webp", video: "assets/ref/startups-fluxo-8-status.mp4", width: 2200, height: 1238, alt: "Usuário abrindo o menu do perfil na tela de status da candidatura" }, alt: "Usuário abrindo o menu do perfil na tela de status da candidatura" },
    ],
  },
  {
    id: "globoplay", slug: "globoplay", title: "Assinaturas e combos do Globoplay", year: "2026", dateLabel: "Outubro — 2026",
    summary: "Projeto conceitual que repensa como o Globoplay apresenta, recomenda e gerencia planos e combos, para que cada pessoa encontre a assinatura certa a partir do que gosta de assistir.",
    subtitle: "Redesenho da jornada de escolha e gerenciamento de assinaturas em um streaming com oferta híbrida: gratuita, paga e com add-ons de parceiros.",
    badge: { url: "assets/ref/selo-muda-2x.webp", alt: "Selo do curso Muda: projeto desenvolvido no curso", href: "https://ux-design.muda.la/" },
    cover: { url: "assets/ref/globoplay-mock-vitrine.webp", width: 3840, height: 2349, alt: "Capa do case Assinaturas e combos do Globoplay: vitrine de planos por perfil de consumo", crop: { x: 50, y: 10 } },
    cardImage: { url: "assets/ref/globoplay-mock-card.webp", width: 3840, height: 3840, alt: "" },
    tags: [{ label: "Web", tone: "blue" }, { label: "UX Research", tone: "violet" }, { label: "Assinatura", tone: "green" }, { label: "Monetização", tone: "amber" }],
    sections: [
      { title: "Contexto", paragraphs: [
        "Este projeto foi desenvolvido no Módulo 4 do curso Muda, com o desafio de olhar para a experiência de assinatura do Globoplay. **É um projeto conceitual**, sem vínculo com a Globo.",
        "O streaming de vídeo já faz parte da rotina de **sete em cada dez brasileiros** das classes A, B e C. Nesse cenário, o Globoplay é o **líder nacional, com mais de 30 milhões de usuários**, e se diferencia por uma oferta muito diversa: conteúdos originais, novelas e produções da Globo, filmes licenciados, canais ao vivo e parcerias com serviços como Telecine, Premiere e Combate.",
        "Na pesquisa de mercado, três tendências apareceram com força: a expansão dos modelos gratuitos com anúncios e híbridos, os pacotes combinados como resposta à fadiga de assinaturas e o ao vivo como estratégia de retenção — frente em que o Globoplay já é forte, com **67% das horas consumidas vindas de conteúdo linear e ao vivo**."] },
      { title: "Problema", paragraphs: [
        "A riqueza de ofertas que fortalece o produto também cria uma **grande complexidade de alternativas na combinação de planos e combos**, somada a uma camada gratuita que é fundamental para o engajamento.",
        "Na prática, usuários chegam a **contratar vários planos em sequência** por não entender que o canal desejado exige um add-on separado, **pagando duas ou três vezes**. Muitos carregam o modelo mental de que uma assinatura dá acesso a tudo, herdado de outras plataformas, e percebem qualquer conteúdo bloqueado depois de pagar como falha ou falta de transparência."] },
      { title: "Pesquisa", paragraphs: [
        "O processo começou com desk research sobre o mercado de streaming no Brasil, as tendências do setor e o posicionamento do Globoplay. Em seguida, organizei o que sabíamos em uma **Matriz CSD**, separando certezas, suposições — como a de que a escolha de plano é impulsiva e orientada por evento — e dúvidas sobre os gatilhos de assinatura e de troca de plano.",
        "A partir de entrevistas, defini **três personas, cada uma com um Job To Be Done**: Juçara, cinéfila e assinante Premium que se frustra ao descobrir que parte do catálogo exige pagamento extra; Joaquim, torcedor que usa o app quase só para futebol e não sabia que podia assinar o Premiere avulso; e Celeste, que assiste novelas e episódios de degustação no plano gratuito, mas tem o orçamento limitado."] },
      { title: "Objetivos e métricas", paragraphs: [
        "Cada Job To Be Done virou um **objetivo de UX com métricas e método de coleta**: clareza na escolha de planos e combos, medida pelos cliques que levam a paywalls, pelo tempo até o clique em assinar e pelos chamados sobre o que está incluso no plano; gerenciamento da assinatura, medido pelo aproveitamento do conteúdo disponível e pela conclusão de upgrades e downgrades; e oferta contextual e justa, medida pela migração do plano gratuito para um pago e pelo clique em notificações de promoção."] },
      { title: "Solução", paragraphs: [
        "A proposta reorganiza a experiência **em torno do que a pessoa quer assistir**, e não das marcas donas de cada produto.",
        "**Vitrine por perfil de consumo**: em vez de uma tabela de siglas, a vitrine pergunta \"o que você gostaria de assistir?\" e apresenta perfis como noveleiros, futebol, cinéfilos, luta e criançada, cada um com o plano ou combo indicado e o preço inicial.",
        "**Área \"Minha assinatura\"**: mostra o plano ativo, o que está incluído e um painel de aproveitamento por categoria. A partir do uso, a interface sugere trocas vantajosas, como migrar para o plano anual, e destaca conteúdos incluídos que nunca foram explorados. Para quem está no plano gratuito, a mesma área recomenda um plano justificado pelo histórico de consumo.",
        "**Ofertas no momento certo**: banners e alertas aparecem ancorados em eventos e comportamentos, como a Copa do Mundo para quem acompanha futebol ou a opção de assinar ou pagar por episódio ao fim da degustação de uma novela."] },
      { title: "Aprendizados", paragraphs: [
        "Como projeto conceitual, o resultado é uma proposta construída a partir das personas e um plano de medição pronto para testar cada hipótese com dados de produto.",
        "O principal aprendizado foi perceber que, em produtos com oferta complexa, a clareza não vem de simplificar o catálogo, mas de **traduzir a oferta para a linguagem do usuário** — conteúdo, hábito e momento — e deixar que o sistema faça a ponte até o plano certo."] },
    ],
    result: null,
    research: [
      {
        "type": "chart",
        "eyebrow": "Desk research → O mercado de streaming no Brasil",
        "title": "Sete em cada 10 brasileiros das classes A, B e C consomem algum streaming de vídeo.",
        "source": "Nexus, 2025",
        "chartTitle": "Estimativa de consumo de plataformas de streaming no Brasil em 2025",
        "chartSource": "JustWatch, Kantar, IBOPE e consultorias de mercado",
        "bars": [
          {
            "label": "Netflix",
            "value": 35
          },
          {
            "label": "Prime",
            "value": 25
          },
          {
            "label": "Disney+",
            "value": 18
          },
          {
            "label": "Max",
            "value": 12
          },
          {
            "label": "Globoplay",
            "value": 10
          },
          {
            "label": "Outros",
            "value": 5
          }
        ]
      },
      {
        "type": "cards",
        "eyebrow": "Desk research → Tendências no mercado de streaming",
        "intro": "A tese central de especialistas voltados ao mercado de streaming é convergente:",
        "introStrong": "sensibilidade a preço, fadiga de assinaturas e dificuldade de reter usuários forçam o setor a simplificar a experiência de escolha.",
        "cards": [
          {
            "tone": "blue",
            "title": "AVOD e modelos híbridos ganham força",
            "text": "Plataformas gratuitas com anúncios (FAST, como Pluto TV, Samsung TV Plus, Tubi) entram no top 10 do Brasil em 2025. Netflix e Disney apostam em planos com anúncios para alcançar usuários sensíveis a preço. Mix AVOD + SVOD ajuda a reter usuários que não querem pagar mais.",
            "source": "FinancialContent 2026; Paraíba Online"
          },
          {
            "tone": "amber",
            "title": "Bundling como antídoto à fadiga de assinaturas",
            "text": "O modelo \"pague por tudo separado\" perde tração. Disney lançou pacote unificando Disney+, Hulu e ESPN. Amazon usa Prime para agregar streaming + e-commerce + entrega + jogos. Mercado Livre no Brasil já oferece combo Netflix + Disney+ + Max + Apple TV em uma assinatura única.",
            "source": "Seu Dinheiro, 2025"
          },
          {
            "tone": "pink",
            "title": "Ao vivo como estratégia de retenção e diferenciação",
            "text": "Netflix construiu infraestrutura própria de live streaming após transmitir NFL e a luta Paul-Tyson (65M streams simultâneos). Amazon compete pelos direitos da NFL e NBA. Ao vivo vira campo de batalha — e o Globoplay já atua nessa frente, com 67% das horas consumidas sendo de conteúdo linear e ao vivo.",
            "source": "FinancialContent 2026; Paraíba Online"
          }
        ]
      },
      {
        "type": "image",
        "eyebrow": "Desk research → Como o Globoplay se posiciona",
        "intro": "O Globoplay, serviço líder de audiência em streaming no Brasil, é uma plataforma com muita diversidade de conteúdo e oferta — uma vantagem competitiva importante em um mercado fragmentado e cada vez mais disputado. Além dos conteúdos em VOD licenciados, Globo ou originais Globoplay, há uma oferta relevante e exclusiva de canais ao vivo e parcerias com outros serviços de streaming.",
        "image": {
          "url": "assets/ref/globoplay-mock-planos-atual.webp",
          "width": 3840,
          "height": 2160,
          "alt": "Página de planos atual do Globoplay, com os planos Padrão com anúncios, Premium e Gratuito"
        },
        "caption": "Página de planos atual do Globoplay"
      },
      {
        "type": "cards",
        "eyebrow": "Matriz CSD",
        "title": "O que já sabíamos, o que supúnhamos e o que precisávamos descobrir",
        "cards": [
          {
            "tone": "green",
            "title": "Certezas",
            "items": [
              "Globoplay lidera o streaming nacional com 30M+ usuários.",
              "O modelo híbrido (gratuito com anúncios + planos pagos) é um ativo, mas cria uma camada extra de complexidade na comunicação de ofertas.",
              "Usuários chegam a contratar múltiplos planos em sequência por não entender que o canal desejado exige um add-on separado — gerando custo duplo ou triplo."
            ]
          },
          {
            "tone": "amber",
            "title": "Suposições",
            "items": [
              "Usuários escolhem planos por conteúdo específico (jogo, série, BBB) e não por lógica comparativa entre planos — a compra é impulsiva e orientada por evento.",
              "Usuários carregam um modelo mental de \"uma assinatura = acesso completo\", herdado do Netflix — qualquer conteúdo bloqueado após pagar é percebido como falha ou traição.",
              "A maioria dos usuários não revisita a área de gerenciamento de assinatura proativamente — só retornam quando encontram um paywall inesperado ou querem cancelar."
            ]
          },
          {
            "tone": "blue",
            "title": "Dúvidas",
            "items": [
              "Qual é o principal gatilho para a primeira assinatura — conteúdo específico, indicação, promoção ou momento de vida? E qual o papel da camada gratuita nesse processo?",
              "O que leva um usuário a mudar de plano? Quanto tempo demora entre o momento de descoberta da necessidade e a ação de upgrade? O que impede a migração imediata?",
              "O valor percebido varia muito por perfil (fã de futebol vs. noveleiro vs. cinéfilo)? Cada perfil tem uma lógica diferente de \"plano ideal\" e disposição a pagar?"
            ]
          }
        ]
      },
      {
        "type": "personas",
        "eyebrow": "Personas",
        "title": "Três jeitos de consumir o Globoplay",
        "personas": [
          {
            "name": "Juçara Rebouças, 52 anos",
            "nickname": "Militante pela volta da locadora",
            "plan": "Globoplay Premium", "planTone": "pink",
            "photo": {
              "url": "assets/ref/globoplay-avatar-1.webp",
              "width": 400,
              "height": 400
            },
            "bio": "Juçara é professora de Português aposentada, amante da sétima arte e indica filmes nacionais no Globoplay para seus alunos estudarem a escuta. Assinante impulsiva, assiste a filmes em seu tempo livre e fica frustrada quando percebe que mesmo assinando o plano Premium, não tem acesso a todo o conteúdo disponível no catálogo.",
            "quote": "“Notei que algumas coisas só aparecem no premium, como conteúdos do GNT, aí saí do plano básico e fui pagar o Premium. Depois disso, aconteceu de eu ver um filme disponível no Globoplay, mas na verdade era do Telecine — aí teria que pagar extra. Acho isso meio absurdo. Parece falta de transparência.”",
            "quoteSource": "Juçara em entrevista",
            "forces": [
              "Costuma receber e dar recomendações de filme que estão em plataformas de streaming com frequência.",
              "Desejo imediato e intenso por um filme específico.",
              "Curadoria de cinema de arte como identidade."
            ],
            "problems": [
              "Não sabe qual é o melhor plano para ela, por ser alguém que quer assistir conteúdo por impulso.",
              "Descobre muros de paywall só na hora de assistir.",
              "Sente que foi \"passada para trás\" pelas plataformas."
            ],
            "jtbd": "Quando estiver escolhendo entre diferentes planos, eu quero entender rapidamente o que cada opção inclui, quais são as diferenças entre elas e quanto custa, para que eu possa tomar uma decisão com segurança em menos de 30 segundos."
          },
          {
            "name": "Joaquim Souza, 39 anos",
            "nickname": "Botafoguense incansável",
            "plan": "Claro Box", "planTone": "red",
            "photo": {
              "url": "assets/ref/globoplay-avatar-2.webp",
              "width": 400,
              "height": 400
            },
            "bio": "Joaquim é advogado e usa o aplicativo do Globoplay quase exclusivamente para assistir campeonatos de futebol: principalmente os jogos do Botafogo, seu time do coração. Assina a Claro Box e, por isso, tem direito a todo o catálogo, mesmo não usufruindo de tudo.",
            "quote": "“Eu nem sabia que existia essa opção [assinar só o Premiere]. Mas, no meu caso, com a Claro Box, talvez não fizesse diferença. Eu também gosto de ter SportTV, então só Premiere não resolveria. Como o pacote completo não muda muito o preço na minha fatura, acaba valendo.”",
            "quoteSource": "Joaquim em entrevista",
            "forces": [
              "Assiste muito Premiere e SportTV — essencial para os campeonatos de futebol cotidianos, Copa e Olimpíadas."
            ],
            "problems": [
              "Não explora muito o catálogo, mesmo tendo acesso a ele inteiro — usa só o que já sabe que está lá.",
              "Não sabia que podia assinar o Premiere avulso (desconhecimento da oferta)."
            ],
            "jtbd": "Quando eu estiver gerenciando minha assinatura, eu quero entender facilmente qual é meu plano atual, quais mudanças posso fazer (adicionar, trocar ou cancelar) e qual será o impacto financeiro de cada opção, para que eu possa ajustar meu plano com confiança e simplicidade, da mesma forma que foi contratá-lo."
          },
          {
            "name": "Celeste Menezes, 65 anos",
            "nickname": "Controle em uma mão, o almoço na outra",
            "plan": "Globoplay Gratuito", "planTone": "blue",
            "photo": {
              "url": "assets/ref/globoplay-avatar-3.webp",
              "width": 400,
              "height": 400
            },
            "bio": "Celeste é dona de casa e mãe de três filhos adultos. Quando está na hora do almoço, adora assistir TV. Liga sempre no Globoplay para assistir uma novela gratuita ou um episódio de uma série no modo degustação. Não paga o streaming por não ter dinheiro na conta sobrando para esse tipo de gasto.",
            "quote": "“Às vezes começo a assistir uma série que aparece lá, vejo um episódio, fico curiosa... aí quando vou ver o segundo, aparece aquela tela pedindo para assinar. Fico triste, mas não vou pagar — não posso ficar gastando com isso. Aí fico sem assistir.”",
            "quoteSource": "Celeste em entrevista",
            "forces": [
              "Novelas da faixa de almoço são o hábito diário mais forte.",
              "Consome episódios avulsos do catálogo gratuito com prazer e regularidade.",
              "BBB ao vivo é um evento que não abre mão — assiste toda edição."
            ],
            "problems": [
              "Gosta de assistir os conteúdos do Globoplay, mas tem uma limitação financeira que a impede de usufruir de forma mais íntegra daquilo que gostaria de consumir.",
              "Não acompanha suficientemente as promoções dos planos e pacotes para poder analisar se poderia pagar."
            ],
            "jtbd": "Quando eu estiver navegando e consumindo conteúdo, eu quero receber ofertas e promoções relevantes, no momento certo e alinhadas ao meu comportamento e contexto, para que eu perceba valor justo no que está sendo oferecido e me sinta motivada a assinar."
          }
        ]
      },
      {
        "type": "table",
        "eyebrow": "Planos de ação",
        "title": "Objetivos, métricas e plano de ação",
        "columns": [
          "Objetivo (UX)",
          "Métrica",
          "Método de coleta de dados",
          "Plano de ação"
        ],
        "rows": [
          {
            "title": "Clareza na escolha de planos e combos",
            "text": "O usuário precisa entender em menos de 30 segundos o que cada plano inclui, qual o diferencial entre eles e quanto vai pagar.",
            "cells": [
              [
                "Quantidade de cliques em conteúdos que não tem acesso e a fazem cair em paywalls.",
                "Tempo médio entre entrada na página de planos e clique em \"assinar\".",
                "% de saída sem conversão.",
                "% de chamados relativos à dúvida \"o que está incluso no meu plano\"."
              ],
              [
                "Analytics de produto — eventos de cliques que levam a muros de paywall e entrada na página de planos até clique em CTA de assinatura.",
                "Quantidade de chamados relativos a dúvidas em relação aos planos."
              ],
              [
                "Fluxo de \"onboarding\" ou de refinamento de plano: \"Qual o melhor plano para você?\".",
                "Vitrine de assinaturas com vocabulário mais próximo do conteúdo que o usuário quer consumir do que das marcas donas dos produtos."
              ]
            ]
          },
          {
            "title": "Gerenciamento da assinatura",
            "text": "O usuário precisa entender facilmente sua assinatura atual e quais opções de mudança estão disponíveis para ele, com impacto financeiro transparente. Adicionar, trocar ou cancelar um plano deve ser tão simples quanto contratar.",
            "cells": [
              [
                "% de consumo do conteúdo que um usuário tem acesso.",
                "% de usuários que concluem um upgrade ou downgrade (com e sem suporte)."
              ],
              [
                "Funil analytics: início do fluxo de alteração de plano sem conclusão."
              ],
              [
                "Área \"Minha assinatura\" robusta, com uma visualização do consumo dentro da aplicação que ajuda a gerenciar a assinatura. Features: \"Card de upgrade por tentativa de acesso\", \"Card de downgrade por baixo uso\", \"Consumo por categoria\" e \"Recomendação de assinatura por histórico de navegação\"."
              ]
            ]
          },
          {
            "title": "Oferta contextual e justa",
            "text": "Ofertas e promoções devem aparecer ao longo da jornada do usuário em momentos estratégicos e, de preferência, de forma personalizada pelo comportamento dele — conteúdos que o fizeram parar no paywall, frequência de uso, épocas como BBB — e percebidas como justas para seu bolso.",
            "cells": [
              [
                "% de usuários que saíram do plano gratuito para um pago.",
                "% de usuários que clicam na notificação/alerta sobre promoção vs. total que o receberam."
              ],
              [
                "Rastreio de eventos na plataforma."
              ],
              [
                "Ofertas ancoradas no histórico do usuário."
              ]
            ]
          }
        ]
      }
    ],
    gallery: [
      g("globoplay-mock-vitrine.webp", 3840, 2349, "Vitrine por perfil de consumo", "Vitrine por perfil de consumo"),
      g("globoplay-mock-assinatura.webp", 3840, 2170, "Minha assinatura — aproveitamento do plano", "Minha assinatura — aproveitamento do plano"),
      g("globoplay-mock-gratuito.webp", 3840, 2170, "Minha assinatura — sugestão de upgrade no plano gratuito", "Minha assinatura — sugestão de upgrade para quem está no plano gratuito"),
      g("globoplay-mock-ofertas.webp", 3840, 2677, "Ofertas contextuais na navegação", "Ofertas contextuais na navegação"),
      g("globoplay-mock-degustacao.webp", 3840, 2160, "Oferta ao fim dos episódios gratuitos", "Oferta ao fim dos episódios gratuitos de uma novela"),
    ],
  },
];
