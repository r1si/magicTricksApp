import type { Dictionary } from "./it-IT";

// Deutsch (de-DE) — übersetzt aus der italienischen Quelle (it-IT).

const dict: Dictionary = {
  common: {
    appName: "Zaubertricks",
    close: "Schließen",
    back: "Zurück",
    backToCollection: "Zurück zur Sammlung",
    keepSecret: "Behalt es für dich.",
    defaultBadge: "Default",
    comingSoon: "Demnächst",
    playGame: "{title} spielen",
  },

  language: {
    label: "Sprache",
    auto: "Automatisch (Gerät)",
    menuLabel: "Sprache wählen",
  },

  home: {
    availableOne: "{count} Spiel verfügbar",
    availableOther: "{count} Spiele verfügbar",
    moreComing: "weitere folgen",
    secretsMenuLabel: "Geheimnisse des Magiers",
    secretsMenuTitle: "Dossier des Magiers",
    secretsMenuItemHint: "Wie es funktioniert und wie du es vorführst",
  },

  offline: {
    title: "Keine Verbindung",
    body: "Der Vorhang ist für einen Augenblick gefallen. Komm wieder online, und die Magie geht genau dort weiter, wo du sie verlassen hast.",
  },

  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Die Vorhersage",
      subtitle: "Das Papier lügt nie",
    },
    "il-pensiero": { title: "Der Gedanke", subtitle: "" },
    "il-filo-invisibile": { title: "Der unsichtbare Faden", subtitle: "" },
  },

  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Die Vorhersage",
      subtitle: "Flip Force — die Multiple-Choice-Vorhersage",
    },
  },

  acaanGame: {
    extractBox: "Zieh die Kartenschachtel heraus, um zu beginnen.",
    phoneClock: {
      title: "Uhr des Telefons",
      body: "Der Wert folgt den echten Sekunden. Aktiviere sie in der Uhr deines Geräts, um sie auf einen Blick abzulesen.",
      close: "Erinnerung schließen",
    },
  },

  acaanSecret: {
    secretEyebrow: "Das Geheimnis",
    intro:
      "**Any Card At Any Number.** Für den Zuschauer ist es ein Wunder: Er denkt an eine Karte, und von allen dreht sich genau diese um. In Wahrheit steuerst du unsichtbar zwei Dinge: die **Farbe** und den **Wert**.",
    suitEyebrow: "Kommando 1 — die Farbe",
    suitTitle: "Der Quadrant",
    suitBody:
      "Der Raum ist, idealerweise, in vier Quadranten geteilt. Die Position des *ersten* Kommandos entscheidet über die Farbe der Karte. Ob du diese Position auf der Karte oder auf dem Bildschirm liest, wählst du weiter unten im **Integrationsmodus**.",
    suits: {
      hearts: "Herz",
      diamonds: "Karo",
      clubs: "Kreuz",
      spades: "Pik",
    },
    quadrantPos: {
      topLeft: "Oben · links",
      topRight: "Oben · rechts",
      bottomLeft: "Unten · links",
      bottomRight: "Unten · rechts",
    },
    valueEyebrow: "Kommando 2 — der Wert",
    valueTitle: "Die Sekunden der Uhr",
    valueBody:
      "Die Sekunden sind ein Zähler, der bei 0 beginnt (oder die echte Uhr des Telefons, wenn du sie einstellst). Der Wert der Karte folgt einer zyklischen Zuordnung in Blöcken von 20.",
    tableSeconds: "Sekunden",
    tableCard: "Karte",
    valueRows: {
      zero: "Blankokarte (die Null des Zyklus)",
      aceToKing: "Ass … König (A, 2 … 10, J, Q, K)",
      joker: "Joker",
      cycleRepeats: "Ass … König (der Zyklus wiederholt sich)",
      aceToKingShort: "Ass … König",
    },
    ruleOfThumb:
      "Faustregel: `Wert = Sekunden mod 20`. `0` → Blankokarte, `1–13` → Kartenwert, `14–19` → Joker. Das Deck enthält 52 Karten, 2 Joker und 1 Blankokarte (insgesamt 55).",
    routineEyebrow: "Die Routine",
    executionTitle: "Die Darbietung",
    steps: [
      {
        t: "Öffne das Spiel",
        d: "Der Sekundenzähler beginnt bei 0 und läuft. Die Uhr oben links wirkt wie ein harmloses Detail: Sie ist dein Instrument.",
      },
      {
        t: "Lege die Karte fest",
        d: "Entscheide, welche Karte erscheinen soll — oder führe den Zuschauer zu einer, die du bequem laden kannst.",
      },
      {
        t: "Lade den Wert",
        d: "Warte auf die richtige Sekunde. Für die Werte 1–13 liest du die Sekunde, wie sie ist; in den späteren Blöcken ziehst du im Kopf 20 oder 40 ab. Für einen Joker wähle eine Sekunde in den Bändern 14–20, 34–40 oder 54–00.",
      },
      {
        t: "Lade die Farbe",
        d: "Gib das Farbkommando im richtigen Quadranten — auf der Karte oder auf dem Bildschirm, je nach deinen Einstellungen. Nur das erste zählt: Spätere Berührungen ändern nichts mehr.",
      },
      {
        t: "Enthülle",
        d: "Doppeltipp auf eine Karte — die oberste des Decks oder eine bereits ausgeteilte: Sie dreht sich um und zeigt genau die Karte, die du geladen hast.",
      },
    ],
    stageEyebrow: "Von der Bühne",
    tipsTitle: "Tipps für die Präsentation",
    tips: [
      "Die Uhr ist dein Anker: Wirf ihr flüchtige Blicke zu, starre sie nie an.",
      "Gewinne Zeit mit deinem Vortrag (Patter): Während du sprichst, wartest du, bis die Sekunde am richtigen Punkt ist.",
      "Das Farbkommando muss natürlich wirken: Es zählt die Position der ersten Berührung, nicht die Geste.",
      "Um den Zuschauer die Karte „wählen“ zu lassen, lenke ihn mit Fragen zu einem Wert, der bequem zu laden ist.",
      "Du kannst die oberste Karte umdrehen oder so viele abziehen, wie du willst: Die erste, die du umdrehst, ist die geladene.",
      "Absolute Verschwiegenheit: keine Proben vor Publikum. Die Magie lebt von der Diskretion.",
    ],
  },

  acaanSettings: {
    eyebrow: "Deine Inszenierung",
    title: "Integrationsmodus",
    intro:
      "Wähle, wie du die beiden Kommandos gibst — Farbe und Wert — und welche Uhr du verwendest. Die Einstellungen bleiben gespeichert und gelten für die nächsten Partien.",
    start: {
      eyebrow: "Der Auftakt",
      title: "Startmodus",
      intro:
        "Wie das Spiel beginnt. Den Auftakt zu variieren lenkt die Aufmerksamkeit des Zuschauers von der Uhr weg.",
      deckLabel: "Deck",
      deckDesc:
        "Es geht direkt mit dem Deck auf dem Filz los (das klassische Verhalten).",
      deckNote:
        "Kommando 2 (Wert): Die Sekunden werden zu Beginn des Swipes der ersten Karte fixiert — wie bisher.",
      boxLabel: "Schachtel",
      boxDesc:
        "Das Deck beginnt in der offenen Schachtel; der Zuschauer zieht sie mit einem Swipe nach unten heraus.",
      boxNote:
        "Kommando 2 (Wert): Die Sekunden werden mit dem Swipe fixiert, mit dem du die Schachtel herausziehst. Gleich danach verschwinden Uhr und Ausgang für den Rest der Partie.",
    },
    quadrant: {
      eyebrow: "Kommando 1 — die Farbe",
      title: "Referenzquadrant",
      intro:
        "Wo die vier Quadranten abgelesen werden, die die Farbe der Karte festlegen.",
      cardLabel: "Karte",
      cardDesc:
        "Die Farbe entsteht dort, wo du die erste Karte berührst. Sie zählt nach abgeschlossenem Swipe oder beim Doppeltipp.",
      screenLabel: "Bildschirm",
      screenDesc:
        "Die Farbe entsteht aus dem Bildschirmquadranten der ersten Berührung: Einmal gedrückt, ist die Wahl getroffen.",
      captionCard: "Karte — wo du das Deck berührst",
      captionScreen: "Bildschirm — Quadrant der ersten Berührung",
    },
    time: {
      eyebrow: "Kommando 2 — der Wert",
      title: "Timing",
      body: "Die Sekunden, die den Wert festlegen, werden immer zu Beginn der Geste fixiert — im Augenblick, den du wählst — und zählen nur, wenn du die Geste vollendest. Der genaue Moment hängt vom Startmodus ab: beim **Deck** ist es der Beginn des Swipes der ersten Karte; bei der **Schachtel** ist es der Swipe, mit dem du die Schachtel herausziehst.",
    },
    clock: {
      eyebrow: "Das Instrument",
      title: "Uhr",
      intro: "Welche Uhr die Sekunden für den Wert liefert.",
      appLabel: "In der App",
      appDesc:
        "Ein diskreter Zähler oben links. Das Spiel versucht, in den Vollbildmodus zu wechseln.",
      phoneLabel: "Telefon",
      phoneDesc: "Der Wert folgt den echten Sekunden der Systemuhr.",
      phoneNote:
        "Denk daran, die Sekunden in der Uhr deines Geräts zu aktivieren: Ohne sie kannst du den Wert nicht ablesen.",
    },
  },

  flipForceGame: {
    introEyebrow: "Das Spiel",
    introBody:
      "Schreib deine Vorhersage auf ein Blatt, leg das Telefon mit dem Display nach unten hin und lass den Zuschauer wählen. Das Papier lügt nie.",
    start: "Beginnen",
  },

  flipForceSecret: {
    secretEyebrow: "Das Geheimnis",
    intro:
      "Du kritzelst eine Vorhersage, legst das Telefon mit dem Display nach unten hin, der Zuschauer trifft eine freie Wahl — und auf dem Blatt steht genau sie. In Wahrheit ist das Blatt auf der Bühne reines Theater: Die App hütet **mehrere vorgezeichnete Vorhersagen** (die *Outs*) und wählt anhand der **Richtung, aus der du das Telefon anhebst**, welche gezeigt wird. Die natürlichste Geste der Welt ist das einzige geheime Kommando.",
    methodEyebrow: "Das Kommando",
    methodTitle: "Die erste Kante",
    methodBody:
      "Während das Telefon auf dem Tisch ruht, kalibrieren sich die Sensoren und warten. In dem Augenblick, in dem die Neigung die Schwelle überschreitet, wird die Richtung **für immer fixiert**: Du kannst die Geste vollenden, wie du willst, sie drehen, zögern — nichts ändert sich mehr. Eine Daumenberührung während des Flips (wenn du Set B aktivierst) verdoppelt die Outs: von 4 auf 8, mit einer unsichtbaren Geste.",
    edgeTop: "Obere Kante",
    edgeRight: "Rechte Kante",
    edgeBottom: "Untere Kante",
    edgeLeft: "Linke Kante",
    faceDown: "Display nach unten",
    edgeCaption:
      "Nur die *erste* Kante zählt, die sich vom Tisch löst. Prüfe (und invertiere gegebenenfalls) die Achsen im Prüfstand.",
    routineEyebrow: "Die Routine",
    executionTitle: "Die Darbietung",
    steps: [
      {
        t: "Kritzle die Vorhersage",
        d: "Öffne das Spiel und zeichne etwas mit konzentrierter Miene. Es ist reines Theater: Die App verwirft alles. Übertreib es nicht — was du hier zeichnest, gibt das Tempo der Zeichnung vor, die später erscheint.",
      },
      {
        t: "Schließe mit der getarnten Geste",
        d: "Doppeltipp mit zwei Fingern auf das Blatt (alternativ: Doppeltipp in die untere rechte Ecke, als würdest du speichern). Die Zeichnung bleibt einen Augenblick eingefroren.",
      },
      {
        t: "Leg das Telefon mit dem Display nach unten hin",
        d: "Während du es umdrehst, blendet der Bildschirm ins volle Schwarz ab: An den Kanten dringt kein Licht heraus. Gib ihm eine Sekunde, um sich „einzupendeln“ — die Sensoren kalibrieren sich von selbst auf dem Tisch.",
      },
      {
        t: "Lass die Wahl treffen",
        d: "Der Zuschauer wählt frei unter den Optionen deiner Routine. Du musst jetzt nur noch eines wissen: von welcher Kante du das Telefon anheben wirst.",
      },
      {
        t: "Hebe von der richtigen Kante an",
        d: "NUR die erste Kante zählt, die sich vom Tisch löst: Sobald du den Schwellenwinkel überschreitest, ist die Wahl fixiert, und der Rest der Geste ändert nichts mehr. Sei entschlossen, nicht theatralisch.",
      },
      {
        t: "Zeig das Blatt",
        d: "Ist das Telefon umgedreht, erscheint die Zeichnung auf dem Notizblock. Kein Button, kein Menü: Du kannst das Telefon dem Publikum in die Hand geben. Zum Neustarten: 3 Sekunden lang in einer Ecke gedrückt halten.",
      },
    ],
    stageEyebrow: "Von der Bühne",
    tipsTitle: "Tipps für die Präsentation",
    tips: [
      "Vier Outs decken fast jede Routine ab (4 ESP-Symbole, 4 Kartenfarben, 4 Gegenstände auf dem Tisch). Baue die Präsentation um 4 Wahlmöglichkeiten auf, bevor du Set B aktivierst.",
      "Weise immer den Default-Out zu und halte einen Satz bereit, um ihn auszuspielen („meine Vorhersage betraf genau das Erste, woran du gedacht hast …“): Er ist das Sicherheitsnetz für mehrdeutige Gesten.",
      "Das Telefon senkrecht nach oben zu heben ist die mehrdeutige Geste schlechthin: Setze sie gezielt ein, wenn du den Default-Out WILLST.",
      "Ist die Enthüllung falsch, hast du 2 Sekunden: Schüttle das Telefon, der Bildschirm wird wieder schwarz („warte, noch nicht“), leg es hin und führe den Flip erneut aus. Nur für Notfälle.",
      "Harter Tisch > weiche Tischdecke: Auf weichem Untergrund erhöhst du den Latch-Winkel um ein paar Grad und übst mehr.",
      "Absolute Verschwiegenheit: Der Prüfstand ist für zu Hause, nie vor Publikum.",
    ],
    checklistEyebrow: "Bevor es auf die Bühne geht",
    checklistTitle: "Checkliste",
    checklist: [
      "„Nicht stören“ aktiv: Eine Benachrichtigung auf dem „schwarzen“ Bildschirm ist das Ende des Tricks.",
      "Helligkeit hoch und fixiert (kein automatisches Abdunkeln mitten in der Enthüllung).",
      "Automatische Sperre: Die App hält den Bildschirm wach, aber vermeide Hüllen, die auf die Tasten drücken.",
      "Mindestens 20 Probe-Flips auf dem Tisch des Abends: 19 von 20 oder besser, sonst neu kalibrieren.",
      "Akku über 20 %: Der Energiesparmodus kann die Sensoren verlangsamen.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Obere Kante",
      RIGHT: "Rechte Kante",
      BOTTOM: "Untere Kante",
      LEFT: "Linke Kante",
    },
    plusTouch: "+ Berührung",
    defaultTrigger: "Default (mehrdeutige Geste)",
    outs: {
      eyebrow: "Die Vorhersagen",
      title: "Deine Outs",
      intro:
        "Zeichne jede Vorhersage mit deiner eigenen Handschrift: Bei der Enthüllung muss das Publikum denselben Strich wiedererkennen, den es beim Kritzeln gesehen hat. Eine zu perfekte Zeichnung würde den Effekt zerstören.",
      namePlaceholder: "Name des Outs (z. B. Herz)",
      nameLabel: "Name des Outs",
      clear: "Leeren",
      save: "Out speichern",
      empty: "Noch kein Out gespeichert: Zeichne oben deine erste Vorhersage.",
      replay: "Replay",
      delete: "Löschen",
    },
    mapping: {
      eyebrow: "Die Zuordnung",
      title: "Richtung → Out",
      intro:
        "Die erste Kante, die du vom Tisch abhebst, entscheidet über die Vorhersage. Verschiedene Routinen können verschiedene Outs verwenden: **Default** ist das Sicherheitsnetz für mehrdeutige Gesten — weise ihn immer zu.",
      routineSelectLabel: "Aktive Routine",
      newRoutine: "Neu",
      deleteRoutine: "Löschen",
      routineNameLabel: "Name der Routine",
      routineDefaultName: "Routine {n}",
      setBTitle: "Set B mit Berührung",
      setBDesc:
        "Ein Finger auf dem Bildschirm während des Flips wählt 4 weitere Outs aus: von 4 auf 8 Vorhersagen. Die Geste ist unsichtbar.",
      animateTitle: "Enthüllung animieren",
      animateDesc:
        "Die Zeichnung setzt sich Strich für Strich neu zusammen, als würdest du sie gerade jetzt schreiben. Deaktiviert (Standard) erscheint der Out sofort fertig gezeichnet.",
    },
    calibration: {
      eyebrow: "Die Feinabstimmung",
      title: "Kalibrierung",
      intro:
        "Jedes Telefon und jeder Tisch sind anders. Justiere die Schwellen und überprüfe sie dann im Prüfstand hier unten: Ziel sind mindestens 19 richtige Erkennungen von 20, bevor es auf die Bühne geht.",
      latch: "Latch-Winkel",
      faceDownStability: "Stabilität mit Display nach unten",
      invertX: "Achse links/rechts invertieren",
      invertY: "Achse oben/unten invertieren",
      ambiguousLabel: "Mehrdeutige Geste",
      ambiguousDesc:
        "„Warten“ gibt der Geste 50 ms, um sich zu definieren; „Default“ springt sofort auf den Reserve-Out.",
      wait: "Warten",
      defaultOption: "Default",
    },
    bench: {
      eyebrow: "Der Probelauf",
      title: "Prüfstand",
      intro:
        "Übe die Geste auf deinem eigenen Tisch, aus allen vier Richtungen, mindestens zwanzig Mal. Leg das Telefon mit dem Display nach unten hin, warte eine Sekunde, hebe es an: Hier siehst du in Echtzeit, was die Engine erkennt.",
      start: "Prüfstand starten",
      stop: "Stopp",
      denied:
        "Zugriff auf die Sensoren verweigert. Unter iOS: Einstellungen → Safari → Bewegung & Ausrichtung, dann per Tipp erneut versuchen.",
      unsupported:
        "Dieses Gerät stellt keine Bewegungssensoren bereit: Versuch es vom Telefon aus.",
      silentNoHttps:
        "Keine Sensordaten: Die Seite läuft NICHT über HTTPS, und der Browser blockiert sie. In der Entwicklung nutze `next dev --experimental-https` (oder localhost); in Produktion braucht es eine HTTPS-Domain.",
      silentNoSensors:
        "Keine Sensordaten: Dieses Gerät stellt sie nicht bereit (oder der Browser blockiert sie). Versuch es vom Telefon aus, über eine HTTPS-Seite.",
      running: "Test läuft",
      state: "Status",
      tilt: "Neigung",
      still: "ruhig",
      touch: "Berührung",
      latch: "Latch",
      ambiguous: "MEHRDEUTIG",
      yes: "ja",
      no: "nein",
      detections: "Erkennungen ({count}):",
      noFlips: "Noch kein Flip abgeschlossen.",
      ambiguousToDefault: "Mehrdeutig → Default",
      noOutMapped: "kein Out zugeordnet",
      lastRunDeniedNote:
        "Hinweis: Beim letzten Start des Spiels war der Zugriff auf die Sensoren verweigert. Auf der Bühne versagt das Spiel nie: Ohne Sensoren kannst du den Default-Out mit einem Doppeltipp mit zwei Fingern auf den schwarzen Bildschirm erzwingen.",
    },
  },
};

export default dict;
