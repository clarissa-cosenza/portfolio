const PERSONA_DESC = "Interface desenhada para tornar as conexões mais simples, contextualizadas e fáceis de gerenciar.";
const g = (file, w, h, alt, caption = null, description = null) => ({ image: { url: `assets/ref/${file}`, width: w, height: h, alt }, alt, caption, description });
const chat = (file, caption) => g(file, 4000, 4000, "Tela da experiência de chat do B.Events", caption, PERSONA_DESC);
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
        "O aplicativo foi desenvolvido pela Iniciativa fis para oferecer uma experiência digital aos participantes de eventos voltados à saúde e inovação, como fswk e rhf.",
        "A experiência reúne ingresso, programação, perfis, conexões entre participantes, transmissão, tradução e transcrição de painéis, além de acesso às gravações e resumos."] },
      { title: "Problema", paragraphs: [
        "Os stakeholders identificaram a ausência de um espaço estruturado e permanente de interação entre usuários. Isso limitava o engajamento contínuo, a construção de comunidade e a retenção no longo prazo."] },
      { title: "Proposta de valor", paragraphs: [
        "Ajudar profissionais da saúde a construírem relacionamentos relevantes e duradouros, por meio de conexões contextualizadas pelos eventos e por interesses em comum.",
        "O chat transforma conexões estabelecidas nos eventos em oportunidades contínuas de interação, com conversas individuais, grupos e sugestões de contatos geradas por matchmaking."] },
    ],
    result: null,
    gallery: [
      g("c68d1d5f3a7cb90ee3a3fa1f5e5a6b36d7128d57.webp", 3840, 2160, "Persona Dr. Alexandre", "Dr. Alexandre — Médico, 25 anos", "Especialista que busca na tecnologia formas de superar ineficiências e acompanha startups de saúde."),
      g("dfe1632aa4e4f3de88e77af8286c0070876761b6.webp", 2731, 4096, "Persona Dulce", "Dulce — Enfermeira, 40 anos", "Referência na equipe e especialista em resolver problemas com poucos recursos, motivada pelo cuidado e pela troca de conhecimento."),
      g("dd6fb2c00a000ab635fcff7f0d33c04ace8c4275.webp", 2370, 4096, "Persona Ricardo", "Ricardo — C-Level, 55 anos", "Diretor de uma grande farmacêutica, focado em decisões estratégicas e conexões que gerem parcerias."),
      chat("d0c4d7b076e4b14ac209716bf0b5428620790f28.webp", "Empty state — usuário sem conexões"),
      chat("eb06b5e5ced8f40e944f75a19963b7070014968f.webp", "Empty state — usuário com conexões, mas sem conversas"),
      chat("dd4c3dfe95c124bab47bd2263004df2b0bdb9e02.webp", "Lista de conversas"),
      chat("2c4312f0a4e5fabb339ca48d7e1f516933fd601a.webp", "Filtro por eventos"),
      chat("72028fc5d7d498f2ada2c45add79bd7fde2b9cd5.webp", "Leitor de QR Code"),
      chat("67ae15008c146a4fcd69476968d72b626e9b1243.webp", "Conversa individual"),
      chat("4566bd4624a0ee26b9f3aedf21826a569c68691b.webp", "Dados do contato"),
      chat("d8d05fecf6980d25ef3f820c181714a1bc312436.webp", "Conexão bloqueada"),
      chat("311baa9e67cdb4b4164a1312173080625dd164a1.webp", "Criar uma nova conversa"),
      chat("bcbe40b7496dc9ea1090b6dfcc63c24c2ec4248e.webp", "Criar uma conversa em grupo"),
      chat("f0503fffac078921b12ee5f1f115acee509f9f39.webp", "Conversa em grupo"),
      chat("c4eebafa45bb9990e5cc213520a4ef1e3caccfbb.webp", "Citar mensagem no chat"),
      chat("cd9edfa0fd80ef216ab99347f6ad36aa916f99e6.webp", "Conversas em fio (threads)"),
      chat("ab01ee4b4d43876fd208cf8cb87069f04dc1caa0.webp", "Reações às mensagens"),
      chat("c785ac830769c60d78d00d1343d5f58a3ebe0627.webp", "Informações do grupo"),
      chat("fbc277cfd0dd05deda3cba014ab169f983662b3c.webp", "Edição de grupo"),
      chat("9f550d6fe9806759c77045162013ee880b3a2797.webp", "Gerenciamento de membros do grupo"),
      chat("4e17596444ffe423dc386e51acc2896b1443437e.webp", "Perfil contextualizado na conversa"),
    ],
  },
  {
    id: "ticket", slug: "ticket", title: "Fluxo de check-out — Bilheteria de ingressos", year: "2026", dateLabel: "Julho — 2026",
    summary: "Redesenho da etapa de identificação da bilheteria para eliminar decisões desnecessárias e reduzir barreiras durante a compra de ingressos.",
    subtitle: "Otimizando a experiência de compra e reduzindo barreiras na jornada de aquisição de ingressos.",
    cover: { url: "assets/ref/ticket-cover.webp", width: 3840, height: 3840, alt: "Capa do case Fluxo de check-out — Bilheteria de ingressos" },
    cardImage: { url: "assets/ref/ticket-cover.webp", width: 3840, height: 3840, alt: "" },
    tags: [{ label: "Web", tone: "blue" }, { label: "UX/UI Design", tone: "violet" }, { label: "Checkout", tone: "green" }, { label: "Autenticação", tone: "teal" }],
    sections: [
      { title: "Contexto", paragraphs: [
        "A fswk é o maior evento de inovação, criatividade, cultura e tendências da saúde da América Latina. A aquisição de ingressos acontece por meio da plataforma Ticket FIS, na qual o usuário seleciona o tipo de ingresso desejado e, em seguida, precisa se identificar para dar continuidade à compra.",
        "Nessa etapa, são oferecidas duas possibilidades: acessar a conta existente por meio do BlueID ou criar um novo cadastro, informando e-mail, confirmação de e-mail, nome e sobrenome."] },
      { title: "Problema", paragraphs: [
        "Durante a análise desse fluxo, foi identificado um problema recorrente: usuários que já possuem cadastro na plataforma acabam preenchendo novamente o formulário de criação de conta. Como o sistema não permite avançar com um e-mail já registrado, essas pessoas encontram um erro que interrompe o processo de compra.",
        "Essa situação gera atrito em uma etapa essencial da jornada de aquisição de ingressos, podendo causar frustração, abandono do fluxo e perda de conversões."] },
      { title: "Solução", paragraphs: [
        "Para simplificar a etapa de identificação e reduzir os atritos no processo de compra, reformulamos o fluxo a partir de uma única informação: o e-mail do comprador.",
        "Em vez de solicitar que o usuário escolha entre acessar uma conta existente pelo BlueID ou criar um novo cadastro, a plataforma passou a identificar automaticamente se aquele endereço de e-mail já está associado a uma conta.",
        "Para usuários com BlueID, o sistema envia um código de autenticação (OTP). Para novos usuários, são apresentados os campos necessários para a criação do cadastro e, em seguida, o endereço também é validado por código.",
        "Dessa forma, unificamos os caminhos de identificação em uma única jornada, tornando o processo mais simples, intuitivo e fluido."] },
      { title: "Resultados e aprendizados", paragraphs: [
        "Após a implementação da nova experiência, deixamos de receber solicitações de suporte relacionadas às dificuldades que motivaram a reformulação.",
        "O projeto reforçou a importância de simplificar decisões ao longo da jornada, antecipando necessidades do usuário e deixando que o próprio sistema assuma parte da complexidade do processo."] },
    ],
    result: null,
    gallery: [
      tela("18f8f2ce387019da7f7ad68294d39762ed977b2c.webp"),
      tela("e11cc5b4dd288046567f0afb7095d2560060dc25.webp"),
      tela("167364daf360674dfd1eb041ca1150524373a1eb.webp"),
      tela("28f82e975e4dc133b83952f64c3de506c7de0d32.webp"),
      tela("0facdf81b88fd426e6714e3cff511b13610d991c.webp"),
    ],
  },
  {
    id: "fluxo-startups", slug: "fluxo-startups", title: "Formulário de inscrição de startups em evento", year: "2025", dateLabel: "Dezembro — 2025",
    summary: "Fluxo integrado de candidatura e avaliação que centralizou inscrições, critérios de seleção e decisões da equipe responsável pela fswk26.",
    subtitle: "Desenvolvimento de uma experiência digital integrada para inscrição, recebimento e avaliação de candidaturas de startups interessadas em expor suas soluções na fswk26.",
    cover: { url: "assets/ref/aa602512aa8bd0d320ffc864116c7473a6df822c.webp", width: 3840, height: 2160, alt: "Capa do case Formulário de startups" },
    cardImage: { url: "assets/ref/startups-card.webp", width: 3840, height: 3840, alt: "" },
    tags: [{ label: "Web", tone: "blue" }, { label: "Formulário", tone: "amber" }, { label: "Design system", tone: "pink" }, { label: "Ferramenta interna", tone: "teal" }],
    sections: [
      { title: "Contexto", paragraphs: [
        "Em dezembro de 2025, iniciei o desenvolvimento de um novo projeto para a fswk26, um dos maiores eventos de inovação, criatividade e tendências da saúde da América Latina.",
        "Uma das iniciativas do evento era abrir espaço para que startups pudessem apresentar suas soluções. Para isso, era necessário criar um canal digital de inscrição acessível pelo site da fswk.",
        "O formulário foi desenvolvido dentro da plataforma própria da empresa, permitindo que as informações enviadas fossem centralizadas e posteriormente acessadas pela equipe responsável pela seleção."] },
      { title: "Problema", paragraphs: [
        "Era necessário estruturar um processo de candidatura que permitisse coletar todas as informações relevantes de maneira clara, organizada e padronizada.",
        "O desafio estava em transformar os critérios do processo seletivo em um formulário digital intuitivo, que orientasse os candidatos e garantisse o recebimento das informações necessárias para uma avaliação consistente."] },
      { title: "Solução", paragraphs: [
        "A solução foi desenvolver um formulário de inscrição integrado à plataforma interna da empresa, conectando a experiência de candidatura ao processo de avaliação das startups.",
        "Cada inscrição enviada era automaticamente disponibilizada na intranet, onde os responsáveis podiam consultar as informações e registrar o aceite ou a recusa de cada candidatura.",
        "Essa integração centralizou as etapas de inscrição e avaliação em um único ambiente, evitando ferramentas externas e reduzindo a fragmentação operacional."] },
    ],
    result: "Ao final do processo seletivo, cerca de 220 startups foram aprovadas e tiveram a oportunidade de expor suas soluções durante a fswk26.",
    gallery: [
      tela("80908df2dfeda558baaf6a36961a8742727c48b6.webp", 1774, 887, "Fluxograma do produto"),
      tela("59c448aec9b60f6761fd09ebe41616cd57345a71.webp", 1859, 4096, "Design system criado para o fluxo"),
      tela("a1791f97f94577d9b85ad8be7183e514f726330b.webp"),
      tela("f9d2c65044c89a411dffcb2dedc5b1c71301a1d9.webp"),
      tela("d7bb90db0ea62cee1fe5aed5d190845912f36cc1.webp"),
      tela("65477628f885b697d86b92a759a4274da78398e2.webp"),
      tela("49ebed3b77e6d1a6b72224654a1cd9f1e246d7cc.webp"),
      tela("edba23e8b764b17d9fe55f874e7df051a8e56053.webp"),
      tela("36d1997987e3ea4792063c566a3812a5123e7054.webp"),
      tela("5cfa44c64161b3956972eee34232c63fcd61b1fe.webp"),
    ],
  },
];
