// Dizionario italiano — è la SORGENTE: il tipo `Dictionary` deriva da qui e
// obbliga tutte le altre lingue ad avere le stesse chiavi (typecheck).
//
// Convenzioni nel testo:
//   **testo**  → evidenziato (strong, avorio pieno)
//   *testo*    → enfasi (corsivo)
//   `testo`    → monospace (valori, formule)
//   {nome}     → interpolazione (es. {count}, {title}, {n})
// Rese dal componente <Rich> (lib/i18n/Rich.tsx).

const dict = {
  common: {
    appName: "Trucchi di Magia",
    close: "Chiudi",
    back: "Torna indietro",
    backToCollection: "Torna alla collezione",
    keepSecret: "Tienilo per te.",
    defaultBadge: "default",
    comingSoon: "In arrivo",
    playGame: "Gioca a {title}",
  },

  language: {
    label: "Lingua",
    auto: "Automatica (dispositivo)",
    menuLabel: "Scegli la lingua",
  },

  home: {
    availableOne: "{count} gioco disponibile",
    availableOther: "{count} giochi disponibili",
    moreComing: "altri in arrivo",
    secretsMenuLabel: "Segreti del mago",
    secretsMenuTitle: "Dossier del mago",
    secretsMenuItemHint: "Come funziona e come eseguirlo",
  },

  offline: {
    title: "Nessuna connessione",
    body: "Il sipario è giù per un istante. Torna online e la magia riprende da dove l'avevi lasciata.",
  },

  // Titoli e sottotitoli dei giochi in Home (chiave = slug).
  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "La Predizione",
      subtitle: "Il foglio non mente",
    },
    "il-pensiero": { title: "Il Pensiero", subtitle: "" },
    "il-filo-invisibile": { title: "Il Filo Invisibile", subtitle: "" },
  },

  // Voci del menu dei segreti (chiave = slug del dossier).
  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "La Predizione",
      subtitle: "Flip Force — la predizione a scelta multipla",
    },
  },

  acaanGame: {
    extractBox: "Estrai la scatolina per iniziare.",
    phoneClock: {
      title: "Orologio del telefono",
      body: "Il valore segue i secondi reali. Attivali nell'orologio del tuo dispositivo per leggerli a colpo d'occhio.",
      close: "Chiudi promemoria",
    },
  },

  acaanSecret: {
    secretEyebrow: "Il segreto",
    intro:
      "**Any Card At Any Number.** Per lo spettatore è un miracolo: pensa una carta e, tra tutte, è proprio quella a girarsi. In realtà controlli tu due cose, in modo invisibile: il **seme** e il **valore**.",
    suitEyebrow: "Comando 1 — il seme",
    suitTitle: "Il quadrante",
    suitBody:
      "Lo spazio è diviso, idealmente, in quattro quadranti. La posizione del *primo* comando decide il seme della carta. Se leggere quella posizione sulla carta o sullo schermo lo scegli più sotto, in **Modalità di integrazione**.",
    suits: {
      hearts: "Cuori",
      diamonds: "Quadri",
      clubs: "Fiori",
      spades: "Picche",
    },
    quadrantPos: {
      topLeft: "Alto · sinistra",
      topRight: "Alto · destra",
      bottomLeft: "Basso · sinistra",
      bottomRight: "Basso · destra",
    },
    valueEyebrow: "Comando 2 — il valore",
    valueTitle: "I secondi dell'orologio",
    valueBody:
      "I secondi sono un contatore che parte da 0 (oppure l'orologio reale del telefono, se lo imposti). Il valore della carta segue una mappatura ciclica a blocchi di 20.",
    tableSeconds: "Secondi",
    tableCard: "Carta",
    valueRows: {
      zero: "Carta bianca (lo zero del ciclo)",
      aceToKing: "Asso … Re (A, 2 … 10, J, Q, K)",
      joker: "Jolly",
      cycleRepeats: "Asso … Re (il ciclo si ripete)",
      aceToKingShort: "Asso … Re",
    },
    ruleOfThumb:
      "Regola pratica: `valore = secondi mod 20`. `0` → carta bianca, `1–13` → valore della carta, `14–19` → Jolly. Il mazzo contiene 52 carte, 2 jolly e 1 bianca (55 in tutto).",
    routineEyebrow: "La routine",
    executionTitle: "L'esecuzione",
    steps: [
      {
        t: "Apri il gioco",
        d: "Il contatore dei secondi parte da 0 e avanza. L'orologio in alto a sinistra sembra un dettaglio innocuo: è il tuo strumento.",
      },
      {
        t: "Fissa la carta",
        d: "Decidi quale carta far apparire — oppure guida lo spettatore verso una che puoi caricare con comodo.",
      },
      {
        t: "Carica il valore",
        d: "Aspetta il secondo giusto. Per i valori 1–13 leggi il secondo così com'è; nei blocchi successivi sottrai mentalmente 20 o 40. Per un Jolly scegli un secondo nelle bande 14–20, 34–40 o 54–00.",
      },
      {
        t: "Carica il seme",
        d: "Dai il comando del seme nel quadrante giusto — sulla carta o sullo schermo, secondo le tue impostazioni. Conta solo il primo: i successivi non cambiano nulla.",
      },
      {
        t: "Rivela",
        d: "Doppio tap sulla carta — quella in cima al mazzo o una già distribuita: si gira e mostra esattamente la carta che hai caricato.",
      },
    ],
    stageEyebrow: "Dal palco",
    tipsTitle: "Consigli di presentazione",
    tips: [
      "L'orologio è la tua ancora: dagli occhiate di sfuggita, non fissarlo mai.",
      "Compra tempo con il discorso (patter): mentre parli, aspetti che il secondo arrivi al punto giusto.",
      "Il comando del seme dev'essere naturale: conta la posizione del primo tocco, non il gesto.",
      "Per far “scegliere” la carta allo spettatore, indirizzalo con domande e influenza verso un valore comodo da caricare.",
      "Puoi girare la carta in cima al mazzo o sfilarne quante vuoi: la prima che giri è quella caricata.",
      "Riservatezza assoluta: niente prove davanti al pubblico. La magia vive nella discrezione.",
    ],
  },

  acaanSettings: {
    eyebrow: "La tua messinscena",
    title: "Modalità di integrazione",
    intro:
      "Scegli come dare i due comandi — seme e valore — e quale orologio usare. Le impostazioni restano salvate e valgono per le prossime partite.",
    start: {
      eyebrow: "L'avvio",
      title: "Modalità di partenza",
      intro:
        "Come comincia il gioco. Variare l'avvio sposta l'attenzione dello spettatore lontano dall'orologio.",
      deckLabel: "Mazzo",
      deckDesc:
        "Si parte direttamente dal mazzo sul feltro (comportamento classico).",
      deckNote:
        "Comando 2 (valore): i secondi si fissano all'inizio dello swipe della prima carta — come ora.",
      boxLabel: "Scatolina",
      boxDesc:
        "Il mazzo parte dentro la scatola aperta; lo spettatore la estrae con uno swipe verso il basso.",
      boxNote:
        "Comando 2 (valore): i secondi si fissano sullo swipe con cui estrai la scatola. Subito dopo orologio e uscita spariscono per il resto della partita.",
    },
    quadrant: {
      eyebrow: "Comando 1 — il seme",
      title: "Quadrante di riferimento",
      intro:
        "Dove leggere i quattro quadranti che fissano il seme della carta.",
      cardLabel: "Carta",
      cardDesc:
        "Il seme nasce dal punto in cui tocchi la prima carta. Vale a swipe completato o al doppio tap.",
      screenLabel: "Schermo",
      screenDesc:
        "Il seme nasce dal quadrante dello schermo al primo tocco: una volta premuto, la scelta è fatta.",
      captionCard: "Carta — dove tocchi sul mazzo",
      captionScreen: "Schermo — quadrante al primo tocco",
    },
    time: {
      eyebrow: "Comando 2 — il valore",
      title: "Tempo",
      body: "I secondi che fissano il valore si bloccano sempre all'inizio del gesto — l'istante che scegli — e valgono solo se completi il gesto. Il momento esatto dipende dalla modalità di partenza: in **mazzo** è l'inizio dello swipe della prima carta; in **scatolina** è lo swipe con cui estrai la scatola.",
    },
    clock: {
      eyebrow: "Lo strumento",
      title: "Orologio",
      intro: "Quale orologio fornisce i secondi del valore.",
      appLabel: "In app",
      appDesc:
        "Contatore discreto in alto a sinistra. Il gioco prova ad andare a tutto schermo.",
      phoneLabel: "Telefono",
      phoneDesc: "Il valore segue i secondi reali dell'orologio di sistema.",
      phoneNote:
        "Ricordati di attivare i secondi nell'orologio del tuo dispositivo: senza, non puoi leggere il valore.",
    },
  },

  flipForceGame: {
    introEyebrow: "Il gioco",
    introBody:
      "Scrivi la tua predizione su un foglio, posa il telefono a faccia in giù e lascia che lo spettatore scelga. Il foglio non mente.",
    start: "Inizia",
  },

  flipForceSecret: {
    secretEyebrow: "Il segreto",
    intro:
      "Scarabocchi una predizione, posi il telefono a faccia in giù, lo spettatore fa una scelta libera — e sul foglio c'è proprio quella. In realtà il foglio di scena è teatro puro: l'app custodisce **più predizioni pre-disegnate** (gli *out*) e sceglie quale mostrare in base alla **direzione da cui sollevi il telefono**. Il gesto più naturale del mondo è l'unico comando segreto.",
    methodEyebrow: "Il comando",
    methodTitle: "Il primo bordo",
    methodBody:
      "Mentre il telefono riposa sul tavolo, i sensori si calibrano e aspettano. Nell'istante in cui l'inclinazione supera la soglia, la direzione viene **fissata per sempre**: puoi completare il gesto come vuoi, ruotarlo, esitare — non cambia più nulla. Un tocco col pollice durante il flip (se attivi il set B) raddoppia gli out: da 4 a 8, con un gesto invisibile.",
    edgeTop: "Bordo alto",
    edgeRight: "Bordo destro",
    edgeBottom: "Bordo basso",
    edgeLeft: "Bordo sinistro",
    faceDown: "faccia in giù",
    edgeCaption:
      "Conta solo il *primo* bordo che si stacca dal tavolo. Verifica (ed eventualmente inverti) gli assi nel banco di prova.",
    routineEyebrow: "La routine",
    executionTitle: "L'esecuzione",
    steps: [
      {
        t: "Scarabocchia la predizione",
        d: "Apri il gioco e disegna qualcosa con aria concentrata. È puro teatro: l'app scarta tutto. Non strafare — quello che disegni qui detta il ritmo del disegno che apparirà.",
      },
      {
        t: "Chiudi con il gesto mascherato",
        d: "Doppio tap con due dita sul foglio (in alternativa: doppio tap nell'angolo in basso a destra, come se salvassi). Il disegno resta congelato un istante.",
      },
      {
        t: "Posa il telefono a faccia in giù",
        d: 'Mentre lo giri, lo schermo sfuma al nero pieno: dai bordi non filtra luce. Aspetta un secondo che il telefono "si assesti" — i sensori si calibrano da soli sul tavolo.',
      },
      {
        t: "Fai fare la scelta",
        d: "Lo spettatore sceglie liberamente tra le opzioni della tua routine. Tu ormai sai solo una cosa: da quale bordo solleverai il telefono.",
      },
      {
        t: "Solleva dal bordo giusto",
        d: "Conta SOLO il primo bordo che si stacca dal tavolo: appena superi l'angolo di soglia la scelta è fissata e il resto del gesto non cambia più nulla. Sii deciso, non teatrale.",
      },
      {
        t: "Mostra il foglio",
        d: "A telefono girato il disegno appare sul block-notes. Nessun bottone, nessun menu: puoi lasciare il telefono in mano al pubblico. Per ricominciare: tieni premuto 3 secondi in un angolo.",
      },
    ],
    stageEyebrow: "Dal palco",
    tipsTitle: "Consigli di presentazione",
    tips: [
      "Quattro out coprono quasi tutte le routine (4 simboli ESP, 4 semi, 4 oggetti sul tavolo). Costruisci la presentazione attorno a 4 scelte prima di attivare il set B.",
      'Assegna sempre l\'out di Default e prepara una frase per giocartelo ("la mia predizione riguardava proprio la prima cosa che hai pensato..."): è la rete di sicurezza dei gesti ambigui.',
      "Sollevare il telefono dritto verso l'alto è il gesto ambiguo per definizione: usalo apposta quando VUOI l'out di default.",
      'Se il reveal è sbagliato hai 2 secondi: scuoti il telefono, lo schermo torna nero ("aspetta, non ancora"), riposa e ri-esegui il flip. Solo per le emergenze.',
      "Tavolo rigido > tovaglia morbida: sul morbido alza l'angolo di latch di qualche grado e prova di più.",
      "Riservatezza assoluta: il banco di prova si usa a casa, mai davanti al pubblico.",
    ],
    checklistEyebrow: "Prima di andare in scena",
    checklistTitle: "Checklist",
    checklist: [
      'Non disturbare attivo: una notifica sullo schermo "nero" è la fine del trucco.',
      "Luminosità alta e fissa (niente auto-oscuramento a metà rivelazione).",
      "Blocco automatico: ci pensa l'app a tenere lo schermo acceso, ma evita custodie che premono i tasti.",
      "Almeno 20 flip di prova sul tavolo della serata: 19 su 20 o meglio, altrimenti ricalibra.",
      "Batteria sopra il 20%: il risparmio energetico può rallentare i sensori.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Bordo alto",
      RIGHT: "Bordo destro",
      BOTTOM: "Bordo basso",
      LEFT: "Bordo sinistro",
    },
    plusTouch: "+ tocco",
    defaultTrigger: "Default (gesto ambiguo)",
    outs: {
      eyebrow: "Le predizioni",
      title: "I tuoi out",
      intro:
        "Disegna ogni predizione con la tua mano: alla rivelazione il pubblico deve riconoscere lo stesso tratto visto durante lo scarabocchio. Un disegno troppo perfetto ucciderebbe l'effetto.",
      namePlaceholder: "Nome dell'out (es. Cuori)",
      nameLabel: "Nome dell'out",
      clear: "Pulisci",
      save: "Salva out",
      empty: "Nessun out registrato: disegna la prima predizione qui sopra.",
      replay: "Replay",
      delete: "Elimina",
    },
    mapping: {
      eyebrow: "La mappa",
      title: "Direzione → out",
      intro:
        "Il primo bordo che stacchi dal tavolo decide la predizione. Routine diverse possono usare out diversi: **Default** è la rete di sicurezza per i gesti ambigui — assegnala sempre.",
      routineSelectLabel: "Routine attiva",
      newRoutine: "Nuova",
      deleteRoutine: "Elimina",
      routineNameLabel: "Nome della routine",
      routineDefaultName: "Routine {n}",
      setBTitle: "Set B con il tocco",
      setBDesc:
        "Un dito sullo schermo durante il flip seleziona altri 4 out: si passa da 4 a 8 predizioni. Il gesto è invisibile.",
      animateTitle: "Anima la rivelazione",
      animateDesc:
        "Il disegno si ri-compone tratto per tratto, come se lo stessi scrivendo ora. Disattivata (default), l'out appare subito già completo.",
    },
    calibration: {
      eyebrow: "La messa a punto",
      title: "Calibrazione",
      intro:
        "Ogni telefono e ogni tavolo sono diversi. Regola le soglie, poi verifica nel banco di prova qui sotto: punta ad almeno 19 riconoscimenti giusti su 20 prima di andare in scena.",
      latch: "Angolo di latch",
      faceDownStability: "Stabilità a faccia in giù",
      invertX: "Inverti asse destra/sinistra",
      invertY: "Inverti asse alto/basso",
      ambiguousLabel: "Gesto ambiguo",
      ambiguousDesc:
        '"Attendi" dà 50 ms al gesto per definirsi; "Default" va subito sull\'out di riserva.',
      wait: "Attendi",
      defaultOption: "Default",
    },
    bench: {
      eyebrow: "Il collaudo",
      title: "Banco di prova",
      intro:
        "Prova il gesto sul tuo tavolo, da tutte e quattro le direzioni, almeno venti volte. Posa il telefono a faccia in giù, aspetta un secondo, solleva: qui vedi cosa rileva il motore, in tempo reale.",
      start: "Avvia il banco di prova",
      stop: "Ferma",
      denied:
        "Accesso ai sensori negato. Su iOS: Impostazioni → Safari → Movimento e orientamento, poi riprova dal tap.",
      unsupported:
        "Questo dispositivo non espone i sensori di movimento: prova dal telefono.",
      silentNoHttps:
        "Nessun dato dai sensori: la pagina NON è in HTTPS e il browser li blocca. In sviluppo usa `next dev --experimental-https` (o localhost); in produzione serve un dominio https.",
      silentNoSensors:
        "Nessun dato dai sensori: questo dispositivo non li espone (o il browser li blocca). Prova dal telefono, da una pagina https.",
      running: "Test in corso",
      state: "stato",
      tilt: "tilt",
      still: "fermo",
      touch: "tocco",
      latch: "latch",
      ambiguous: "AMBIGUO",
      yes: "sì",
      no: "no",
      detections: "Rilevamenti ({count}):",
      noFlips: "Ancora nessun flip completato.",
      ambiguousToDefault: "Ambiguo → default",
      noOutMapped: "nessun out mappato",
      lastRunDeniedNote:
        "Nota: all'ultimo avvio del gioco l'accesso ai sensori risultava negato. In scena il gioco non fallisce mai: senza sensori puoi forzare l'out di default con un doppio tap a due dita sullo schermo nero.",
    },
  },
};

// Il tipo di TUTTI i dizionari: le altre lingue dichiarano `const dict:
// Dictionary` così il typecheck garantisce che nessuna chiave manchi.
export type Dictionary = typeof dict;

export default dict;
