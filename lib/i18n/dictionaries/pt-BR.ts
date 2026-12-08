import type { Dictionary } from "./it-IT";

// Português (Brasil) — pt-BR.

const dict: Dictionary = {
  common: {
    appName: "Truques de Mágica",
    close: "Fechar",
    back: "Voltar",
    backToCollection: "Voltar à coleção",
    keepSecret: "Guarde para você.",
    defaultBadge: "padrão",
    comingSoon: "Em breve",
    playGame: "Jogar {title}",
  },

  language: {
    label: "Idioma",
    auto: "Automático (dispositivo)",
    menuLabel: "Escolha o idioma",
  },

  home: {
    availableOne: "{count} jogo disponível",
    availableOther: "{count} jogos disponíveis",
    moreComing: "outros a caminho",
    secretsMenuLabel: "Segredos do mágico",
    secretsMenuTitle: "Dossiê do mágico",
    secretsMenuItemHint: "Como funciona e como executá-lo",
  },

  offline: {
    title: "Sem conexão",
    body: "A cortina desceu por um instante. Volte a ficar online e a mágica recomeça de onde você parou.",
  },

  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "A Predição",
      subtitle: "O papel não mente",
    },
    "il-pensiero": { title: "O Pensamento", subtitle: "" },
    "il-filo-invisibile": { title: "O Fio Invisível", subtitle: "" },
  },

  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "A Predição",
      subtitle: "Flip Force — a predição de múltipla escolha",
    },
  },

  acaanGame: {
    extractBox: "Puxe a caixinha para começar.",
    phoneClock: {
      title: "Relógio do telefone",
      body: "O valor segue os segundos reais. Ative-os no relógio do seu dispositivo para lê-los num piscar de olhos.",
      close: "Dispensar lembrete",
    },
  },

  acaanSecret: {
    secretEyebrow: "O segredo",
    intro:
      "**Any Card At Any Number.** Para o espectador é um milagre: ele pensa numa carta e, entre todas, é justamente aquela que se vira. Na verdade você controla duas coisas, de modo invisível: o **naipe** e o **valor**.",
    suitEyebrow: "Comando 1 — o naipe",
    suitTitle: "O quadrante",
    suitBody:
      "O espaço é dividido, idealmente, em quatro quadrantes. A posição do *primeiro* comando decide o naipe da carta. Se essa posição é lida na carta ou na tela, você escolhe mais abaixo, em **Modo de integração**.",
    suits: {
      hearts: "Copas",
      diamonds: "Ouros",
      clubs: "Paus",
      spades: "Espadas",
    },
    quadrantPos: {
      topLeft: "Cima · esquerda",
      topRight: "Cima · direita",
      bottomLeft: "Baixo · esquerda",
      bottomRight: "Baixo · direita",
    },
    valueEyebrow: "Comando 2 — o valor",
    valueTitle: "Os segundos do relógio",
    valueBody:
      "Os segundos são um contador que parte de 0 (ou o relógio real do telefone, se você o configurar). O valor da carta segue um mapeamento cíclico em blocos de 20.",
    tableSeconds: "Segundos",
    tableCard: "Carta",
    valueRows: {
      zero: "Carta em branco (o zero do ciclo)",
      aceToKing: "Ás … Rei (A, 2 … 10, J, Q, K)",
      joker: "Curinga",
      cycleRepeats: "Ás … Rei (o ciclo se repete)",
      aceToKingShort: "Ás … Rei",
    },
    ruleOfThumb:
      "Regra prática: `valor = segundos mod 20`. `0` → carta em branco, `1–13` → valor da carta, `14–19` → Curinga. O baralho contém 52 cartas, 2 curingas e 1 em branco (55 no total).",
    routineEyebrow: "A rotina",
    executionTitle: "A execução",
    steps: [
      {
        t: "Abra o jogo",
        d: "O contador de segundos parte de 0 e avança. O relógio no canto superior esquerdo parece um detalhe inocente: é o seu instrumento.",
      },
      {
        t: "Defina a carta",
        d: "Decida qual carta deve aparecer — ou conduza o espectador até uma que você possa carregar com tranquilidade.",
      },
      {
        t: "Carregue o valor",
        d: "Espere o segundo certo. Para os valores 1–13, leia o segundo como está; nos blocos seguintes, subtraia mentalmente 20 ou 40. Para um Curinga, escolha um segundo nas faixas 14–20, 34–40 ou 54–00.",
      },
      {
        t: "Carregue o naipe",
        d: "Dê o comando do naipe no quadrante certo — na carta ou na tela, conforme suas configurações. Só o primeiro conta: os seguintes não mudam nada.",
      },
      {
        t: "Revele",
        d: "Toque duplo na carta — a do topo do baralho ou uma já distribuída: ela se vira e mostra exatamente a carta que você carregou.",
      },
    ],
    stageEyebrow: "Do palco",
    tipsTitle: "Dicas de apresentação",
    tips: [
      "O relógio é a sua âncora: lance olhares de relance, nunca o encare.",
      "Ganhe tempo com a conversa (patter): enquanto fala, você espera o segundo chegar ao ponto certo.",
      "O comando do naipe deve ser natural: o que conta é a posição do primeiro toque, não o gesto.",
      "Para o espectador “escolher” a carta, direcione-o com perguntas e influencie rumo a um valor fácil de carregar.",
      "Você pode virar a carta do topo do baralho ou distribuir quantas quiser: a primeira que virar é a carregada.",
      "Discrição absoluta: nada de ensaios diante do público. A mágica vive no sigilo.",
    ],
  },

  acaanSettings: {
    eyebrow: "A sua encenação",
    title: "Modo de integração",
    intro:
      "Escolha como dar os dois comandos — naipe e valor — e qual relógio usar. As configurações ficam salvas e valem para as próximas partidas.",
    start: {
      eyebrow: "A abertura",
      title: "Modo de início",
      intro:
        "Como o jogo começa. Variar a abertura desvia a atenção do espectador para longe do relógio.",
      deckLabel: "Baralho",
      deckDesc:
        "Começa direto do baralho sobre o feltro (comportamento clássico).",
      deckNote:
        "Comando 2 (valor): os segundos travam no início do swipe da primeira carta — como agora.",
      boxLabel: "Caixinha",
      boxDesc:
        "O baralho começa dentro da caixa aberta; o espectador o puxa com um swipe para baixo.",
      boxNote:
        "Comando 2 (valor): os segundos travam no swipe com que você puxa a caixa. Logo depois, o relógio e a saída somem pelo resto da partida.",
    },
    quadrant: {
      eyebrow: "Comando 1 — o naipe",
      title: "Quadrante de referência",
      intro: "Onde ler os quatro quadrantes que definem o naipe da carta.",
      cardLabel: "Carta",
      cardDesc:
        "O naipe nasce do ponto em que você toca a primeira carta. Vale ao completar o swipe ou no toque duplo.",
      screenLabel: "Tela",
      screenDesc:
        "O naipe nasce do quadrante da tela no primeiro toque: uma vez pressionado, a escolha está feita.",
      captionCard: "Carta — onde você toca no baralho",
      captionScreen: "Tela — quadrante do primeiro toque",
    },
    time: {
      eyebrow: "Comando 2 — o valor",
      title: "Tempo",
      body: "Os segundos que definem o valor sempre travam no início do gesto — o instante que você escolhe — e só valem se você completar o gesto. O momento exato depende do modo de início: no **baralho** é o início do swipe da primeira carta; na **caixinha** é o swipe com que você puxa a caixa.",
    },
    clock: {
      eyebrow: "O instrumento",
      title: "Relógio",
      intro: "Qual relógio fornece os segundos do valor.",
      appLabel: "No app",
      appDesc:
        "Contador discreto no canto superior esquerdo. O jogo tenta entrar em tela cheia.",
      phoneLabel: "Telefone",
      phoneDesc: "O valor segue os segundos reais do relógio do sistema.",
      phoneNote:
        "Lembre-se de ativar os segundos no relógio do seu dispositivo: sem eles, você não consegue ler o valor.",
    },
  },

  flipForceGame: {
    introEyebrow: "O jogo",
    introBody:
      "Escreva a sua predição numa folha, deixe o telefone virado para baixo e deixe o espectador escolher. O papel não mente.",
    start: "Começar",
  },

  flipForceSecret: {
    secretEyebrow: "O segredo",
    intro:
      "Você rabisca uma predição, deixa o telefone virado para baixo, o espectador faz uma escolha livre — e na folha está exatamente aquela. Na verdade a folha de cena é puro teatro: o app guarda **várias predições pré-desenhadas** (os *outs*) e escolhe qual mostrar com base na **direção pela qual você levanta o telefone**. O gesto mais natural do mundo é o único comando secreto.",
    methodEyebrow: "O comando",
    methodTitle: "A primeira borda",
    methodBody:
      "Enquanto o telefone repousa sobre a mesa, os sensores se calibram e esperam. No instante em que a inclinação ultrapassa o limiar, a direção é **fixada para sempre**: você pode completar o gesto como quiser, girá-lo, hesitar — nada mais muda. Um toque com o polegar durante o flip (se você ativar o conjunto B) dobra os outs: de 4 para 8, com um gesto invisível.",
    edgeTop: "Borda de cima",
    edgeRight: "Borda direita",
    edgeBottom: "Borda de baixo",
    edgeLeft: "Borda esquerda",
    faceDown: "virado para baixo",
    edgeCaption:
      "Só conta a *primeira* borda que se desprende da mesa. Verifique (e, se preciso, inverta) os eixos na bancada de testes.",
    routineEyebrow: "A rotina",
    executionTitle: "A execução",
    steps: [
      {
        t: "Rabisque a predição",
        d: "Abra o jogo e desenhe algo com ar concentrado. É puro teatro: o app descarta tudo. Não exagere — o que você desenha aqui dita o ritmo do desenho que vai aparecer.",
      },
      {
        t: "Encerre com o gesto disfarçado",
        d: "Toque duplo com dois dedos na folha (alternativa: toque duplo no canto inferior direito, como se estivesse salvando). O desenho fica congelado por um instante.",
      },
      {
        t: "Deixe o telefone virado para baixo",
        d: 'Enquanto você o vira, a tela esmaece até o preto total: nenhuma luz vaza pelas bordas. Espere um segundo para o telefone "se assentar" — os sensores se calibram sozinhos na mesa.',
      },
      {
        t: "Faça a escolha acontecer",
        d: "O espectador escolhe livremente entre as opções da sua rotina. A essa altura você só precisa saber uma coisa: por qual borda vai levantar o telefone.",
      },
      {
        t: "Levante pela borda certa",
        d: "SÓ conta a primeira borda que se desprende da mesa: assim que você passa do ângulo de limiar, a escolha é fixada e o resto do gesto não muda mais nada. Seja decidido, não teatral.",
      },
      {
        t: "Mostre a folha",
        d: "Com o telefone virado, o desenho aparece no bloco de notas. Nenhum botão, nenhum menu: você pode deixar o telefone na mão do público. Para recomeçar: mantenha pressionado por 3 segundos num canto.",
      },
    ],
    stageEyebrow: "Do palco",
    tipsTitle: "Dicas de apresentação",
    tips: [
      "Quatro outs cobrem quase todas as rotinas (4 símbolos ESP, 4 naipes, 4 objetos sobre a mesa). Construa a apresentação em torno de 4 escolhas antes de ativar o conjunto B.",
      'Sempre atribua o out Padrão e prepare uma frase para jogá-lo ("a minha predição era justamente sobre a primeira coisa que você pensou..."): é a rede de segurança dos gestos ambíguos.',
      "Levantar o telefone reto para cima é o gesto ambíguo por definição: use-o de propósito quando você QUISER o out padrão.",
      'Se a revelação estiver errada, você tem 2 segundos: sacuda o telefone, a tela volta ao preto ("espera, ainda não"), apoie-o e refaça o flip. Só para emergências.',
      "Mesa rígida > toalha macia: em superfícies macias, aumente o ângulo de latch em alguns graus e treine mais.",
      "Discrição absoluta: a bancada de testes se usa em casa, nunca diante do público.",
    ],
    checklistEyebrow: "Antes de entrar em cena",
    checklistTitle: "Checklist",
    checklist: [
      'Não perturbe ativado: uma notificação na tela "preta" é o fim do truque.',
      "Brilho alto e fixo (nada de escurecimento automático no meio da revelação).",
      "Bloqueio automático: o app se encarrega de manter a tela acesa, mas evite capas que pressionam os botões.",
      "Pelo menos 20 flips de treino na mesa da noite: 19 em 20 ou melhor, senão recalibre.",
      "Bateria acima de 20%: a economia de energia pode deixar os sensores lentos.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Borda de cima",
      RIGHT: "Borda direita",
      BOTTOM: "Borda de baixo",
      LEFT: "Borda esquerda",
    },
    plusTouch: "+ toque",
    defaultTrigger: "Padrão (gesto ambíguo)",
    outs: {
      eyebrow: "As predições",
      title: "Os seus outs",
      intro:
        "Desenhe cada predição com a sua própria letra: na revelação, o público deve reconhecer o mesmo traço visto durante o rabisco. Um desenho perfeito demais mataria o efeito.",
      namePlaceholder: "Nome do out (ex.: Copas)",
      nameLabel: "Nome do out",
      clear: "Limpar",
      save: "Salvar out",
      empty: "Nenhum out registrado: desenhe a primeira predição aqui em cima.",
      replay: "Replay",
      delete: "Excluir",
    },
    mapping: {
      eyebrow: "O mapa",
      title: "Direção → out",
      intro:
        "A primeira borda que você desprende da mesa decide a predição. Rotinas diferentes podem usar outs diferentes: **Padrão** é a rede de segurança para os gestos ambíguos — atribua-a sempre.",
      routineSelectLabel: "Rotina ativa",
      newRoutine: "Nova",
      deleteRoutine: "Excluir",
      routineNameLabel: "Nome da rotina",
      routineDefaultName: "Rotina {n}",
      setBTitle: "Conjunto B com o toque",
      setBDesc:
        "Um dedo na tela durante o flip seleciona outros 4 outs: você passa de 4 para 8 predições. O gesto é invisível.",
      animateTitle: "Animar a revelação",
      animateDesc:
        "O desenho se recompõe traço a traço, como se você o estivesse escrevendo agora. Desativada (padrão), o out aparece já completo.",
    },
    calibration: {
      eyebrow: "O ajuste fino",
      title: "Calibração",
      intro:
        "Cada telefone e cada mesa são diferentes. Ajuste os limiares e depois verifique na bancada de testes aqui embaixo: busque pelo menos 19 detecções corretas em 20 antes de entrar em cena.",
      latch: "Ângulo de latch",
      faceDownStability: "Estabilidade virado para baixo",
      invertX: "Inverter eixo direita/esquerda",
      invertY: "Inverter eixo cima/baixo",
      ambiguousLabel: "Gesto ambíguo",
      ambiguousDesc:
        '"Aguardar" dá 50 ms para o gesto se definir; "Padrão" vai direto para o out reserva.',
      wait: "Aguardar",
      defaultOption: "Padrão",
    },
    bench: {
      eyebrow: "O ensaio",
      title: "Bancada de testes",
      intro:
        "Treine o gesto na sua mesa, pelas quatro direções, pelo menos vinte vezes. Deixe o telefone virado para baixo, espere um segundo, levante: aqui você vê o que o motor detecta, em tempo real.",
      start: "Iniciar a bancada de testes",
      stop: "Parar",
      denied:
        "Acesso aos sensores negado. No iOS: Ajustes → Safari → Movimento e Orientação, depois tente de novo a partir de um toque.",
      unsupported:
        "Este dispositivo não expõe os sensores de movimento: tente pelo telefone.",
      silentNoHttps:
        "Nenhum dado dos sensores: a página NÃO está em HTTPS e o navegador os bloqueia. Em desenvolvimento, use `next dev --experimental-https` (ou localhost); em produção é preciso um domínio https.",
      silentNoSensors:
        "Nenhum dado dos sensores: este dispositivo não os expõe (ou o navegador os bloqueia). Tente pelo telefone, numa página https.",
      running: "Teste em andamento",
      state: "estado",
      tilt: "tilt",
      still: "parado",
      touch: "toque",
      latch: "latch",
      ambiguous: "AMBÍGUO",
      yes: "sim",
      no: "não",
      detections: "Detecções ({count}):",
      noFlips: "Nenhum flip completado ainda.",
      ambiguousToDefault: "Ambíguo → padrão",
      noOutMapped: "nenhum out mapeado",
      lastRunDeniedNote:
        "Nota: na última abertura do jogo, o acesso aos sensores constava como negado. Em cena o jogo nunca falha: sem sensores você pode forçar o out padrão com um toque duplo de dois dedos na tela preta.",
    },
  },
};

export default dict;
