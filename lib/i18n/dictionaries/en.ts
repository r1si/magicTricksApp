import type { Dictionary } from "./it-IT";

// English — default/fallback locale (bundled statically, always available).

const dict: Dictionary = {
  common: {
    appName: "Magic Tricks",
    close: "Close",
    back: "Go back",
    backToCollection: "Back to the collection",
    keepSecret: "Keep it to yourself.",
    defaultBadge: "default",
    comingSoon: "Coming soon",
    playGame: "Play {title}",
  },

  language: {
    label: "Language",
    auto: "Automatic (device)",
    menuLabel: "Choose language",
  },

  home: {
    availableOne: "{count} game available",
    availableOther: "{count} games available",
    moreComing: "more on the way",
    secretsMenuLabel: "Magician's secrets",
    secretsMenuTitle: "Magician's dossier",
    secretsMenuItemHint: "How it works and how to perform it",
  },

  offline: {
    title: "No connection",
    body: "The curtain is down for a moment. Come back online and the magic picks up right where you left it.",
  },

  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "The Prediction",
      subtitle: "The paper never lies",
    },
    "il-pensiero": { title: "The Thought", subtitle: "" },
    "il-filo-invisibile": { title: "The Invisible Thread", subtitle: "" },
  },

  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "The Prediction",
      subtitle: "Flip Force — the multiple-choice prediction",
    },
  },

  acaanGame: {
    extractBox: "Pull out the card box to begin.",
    phoneClock: {
      title: "Phone clock",
      body: "The value follows the real seconds. Turn seconds on in your device's clock so you can read them at a glance.",
      close: "Dismiss reminder",
    },
  },

  acaanSecret: {
    secretEyebrow: "The secret",
    intro:
      "**Any Card At Any Number.** To the spectator it's a miracle: they think of a card and, out of all of them, that very one turns over. In reality you invisibly control two things: the **suit** and the **value**.",
    suitEyebrow: "Command 1 — the suit",
    suitTitle: "The quadrant",
    suitBody:
      "The space is divided, ideally, into four quadrants. The position of the *first* command decides the card's suit. Whether that position is read on the card or on the screen is your choice below, in **Integration mode**.",
    suits: {
      hearts: "Hearts",
      diamonds: "Diamonds",
      clubs: "Clubs",
      spades: "Spades",
    },
    quadrantPos: {
      topLeft: "Top · left",
      topRight: "Top · right",
      bottomLeft: "Bottom · left",
      bottomRight: "Bottom · right",
    },
    valueEyebrow: "Command 2 — the value",
    valueTitle: "The clock's seconds",
    valueBody:
      "The seconds are a counter starting at 0 (or the phone's real clock, if you set it). The card's value follows a cyclic mapping in blocks of 20.",
    tableSeconds: "Seconds",
    tableCard: "Card",
    valueRows: {
      zero: "Blank card (the cycle's zero)",
      aceToKing: "Ace … King (A, 2 … 10, J, Q, K)",
      joker: "Joker",
      cycleRepeats: "Ace … King (the cycle repeats)",
      aceToKingShort: "Ace … King",
    },
    ruleOfThumb:
      "Rule of thumb: `value = seconds mod 20`. `0` → blank card, `1–13` → card value, `14–19` → Joker. The deck holds 52 cards, 2 jokers and 1 blank (55 in all).",
    routineEyebrow: "The routine",
    executionTitle: "The performance",
    steps: [
      {
        t: "Open the game",
        d: "The seconds counter starts at 0 and climbs. The clock in the top-left looks like a harmless detail: it's your instrument.",
      },
      {
        t: "Settle on the card",
        d: "Decide which card should appear — or steer the spectator toward one you can load comfortably.",
      },
      {
        t: "Load the value",
        d: "Wait for the right second. For values 1–13 read the second as it is; in the later blocks mentally subtract 20 or 40. For a Joker pick a second in the 14–20, 34–40 or 54–00 bands.",
      },
      {
        t: "Load the suit",
        d: "Give the suit command in the right quadrant — on the card or on the screen, per your settings. Only the first one counts: later touches change nothing.",
      },
      {
        t: "Reveal",
        d: "Double-tap a card — the one on top of the deck or one already dealt: it flips and shows exactly the card you loaded.",
      },
    ],
    stageEyebrow: "From the stage",
    tipsTitle: "Presentation tips",
    tips: [
      "The clock is your anchor: steal glances at it, never stare.",
      "Buy time with patter: while you talk, you wait for the second to reach the right spot.",
      "The suit command must feel natural: what counts is the position of the first touch, not the gesture.",
      "To let the spectator “choose” the card, guide them with questions toward a value that's easy to load.",
      "You can flip the top card or deal off as many as you like: the first one you flip is the loaded one.",
      "Absolute discretion: no rehearsing in front of the audience. Magic lives in secrecy.",
    ],
  },

  acaanSettings: {
    eyebrow: "Your staging",
    title: "Integration mode",
    intro:
      "Choose how to give the two commands — suit and value — and which clock to use. Settings are saved and apply to your next games.",
    start: {
      eyebrow: "The opening",
      title: "Starting mode",
      intro:
        "How the game begins. Varying the opening pulls the spectator's attention away from the clock.",
      deckLabel: "Deck",
      deckDesc:
        "You start straight from the deck on the felt (the classic behaviour).",
      deckNote:
        "Command 2 (value): the seconds lock at the start of the first card's swipe — as before.",
      boxLabel: "Card box",
      boxDesc:
        "The deck starts inside the open box; the spectator pulls it out with a downward swipe.",
      boxNote:
        "Command 2 (value): the seconds lock on the swipe that pulls out the box. Right after, the clock and the exit vanish for the rest of the game.",
    },
    quadrant: {
      eyebrow: "Command 1 — the suit",
      title: "Reference quadrant",
      intro: "Where to read the four quadrants that set the card's suit.",
      cardLabel: "Card",
      cardDesc:
        "The suit comes from where you touch the first card. It counts once the swipe completes, or on double-tap.",
      screenLabel: "Screen",
      screenDesc:
        "The suit comes from the screen quadrant of the first touch: once pressed, the choice is made.",
      captionCard: "Card — where you touch the deck",
      captionScreen: "Screen — quadrant of the first touch",
    },
    time: {
      eyebrow: "Command 2 — the value",
      title: "Timing",
      body: "The seconds that set the value always lock at the start of the gesture — the instant you choose — and only count if you complete the gesture. The exact moment depends on the starting mode: with the **deck** it's the start of the first card's swipe; with the **card box** it's the swipe that pulls the box out.",
    },
    clock: {
      eyebrow: "The instrument",
      title: "Clock",
      intro: "Which clock provides the value's seconds.",
      appLabel: "In app",
      appDesc:
        "A discreet counter in the top-left. The game tries to go full screen.",
      phoneLabel: "Phone",
      phoneDesc: "The value follows the system clock's real seconds.",
      phoneNote:
        "Remember to turn seconds on in your device's clock: without them, you can't read the value.",
    },
  },

  flipForceGame: {
    introEyebrow: "The game",
    introBody:
      "Write your prediction on a sheet, place the phone face down and let the spectator choose. The paper never lies.",
    start: "Begin",
  },

  flipForceSecret: {
    secretEyebrow: "The secret",
    intro:
      "You scribble a prediction, place the phone face down, the spectator makes a free choice — and the sheet shows exactly that. In reality the on-stage sheet is pure theatre: the app keeps **several pre-drawn predictions** (the *outs*) and picks which one to show based on the **direction you lift the phone from**. The most natural gesture in the world is the only secret command.",
    methodEyebrow: "The command",
    methodTitle: "The first edge",
    methodBody:
      "While the phone rests on the table, the sensors calibrate and wait. The instant the tilt crosses the threshold, the direction is **locked for good**: you can finish the gesture however you like, rotate it, hesitate — nothing changes any more. A thumb touch during the flip (with set B enabled) doubles the outs: from 4 to 8, with an invisible gesture.",
    edgeTop: "Top edge",
    edgeRight: "Right edge",
    edgeBottom: "Bottom edge",
    edgeLeft: "Left edge",
    faceDown: "face down",
    edgeCaption:
      "Only the *first* edge that leaves the table counts. Check (and if needed invert) the axes in the test bench.",
    routineEyebrow: "The routine",
    executionTitle: "The performance",
    steps: [
      {
        t: "Scribble the prediction",
        d: "Open the game and draw something with a look of concentration. It's pure theatre: the app discards everything. Don't overdo it — what you draw here sets the pace of the drawing that will appear.",
      },
      {
        t: "Close with the masked gesture",
        d: "Two-finger double-tap on the sheet (alternatively: double-tap the bottom-right corner, as if saving). The drawing stays frozen for a moment.",
      },
      {
        t: "Place the phone face down",
        d: 'As you turn it over, the screen fades to full black: no light leaks from the edges. Give it a second to "settle" — the sensors calibrate themselves on the table.',
      },
      {
        t: "Have the choice made",
        d: "The spectator chooses freely among your routine's options. By now you only need to know one thing: which edge you'll lift the phone from.",
      },
      {
        t: "Lift from the right edge",
        d: "ONLY the first edge that leaves the table counts: as soon as you pass the threshold angle the choice is locked and the rest of the gesture changes nothing. Be decisive, not theatrical.",
      },
      {
        t: "Show the sheet",
        d: "Once the phone is turned over, the drawing appears on the notepad. No buttons, no menus: you can hand the phone to the audience. To start over: press and hold a corner for 3 seconds.",
      },
    ],
    stageEyebrow: "From the stage",
    tipsTitle: "Presentation tips",
    tips: [
      "Four outs cover almost every routine (4 ESP symbols, 4 suits, 4 objects on the table). Build the presentation around 4 choices before enabling set B.",
      'Always assign the Default out and keep a line ready to play it ("my prediction was about the very first thing you thought of..."): it\'s the safety net for ambiguous gestures.',
      "Lifting the phone straight up is the ambiguous gesture by definition: use it on purpose when you WANT the default out.",
      'If the reveal is wrong you have 2 seconds: shake the phone, the screen goes back to black ("wait, not yet"), set it down and redo the flip. Emergencies only.',
      "Hard table > soft tablecloth: on soft surfaces raise the latch angle a few degrees and practise more.",
      "Absolute discretion: the test bench is for home, never in front of an audience.",
    ],
    checklistEyebrow: "Before going on stage",
    checklistTitle: "Checklist",
    checklist: [
      'Do Not Disturb on: one notification on the "black" screen is the end of the trick.',
      "Brightness high and fixed (no auto-dimming halfway through the reveal).",
      "Auto-lock: the app keeps the screen awake, but avoid cases that press the buttons.",
      "At least 20 practice flips on the night's table: 19 out of 20 or better, otherwise recalibrate.",
      "Battery above 20%: power saving can slow the sensors down.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Top edge",
      RIGHT: "Right edge",
      BOTTOM: "Bottom edge",
      LEFT: "Left edge",
    },
    plusTouch: "+ touch",
    defaultTrigger: "Default (ambiguous gesture)",
    outs: {
      eyebrow: "The predictions",
      title: "Your outs",
      intro:
        "Draw every prediction in your own hand: at the reveal the audience must recognise the same stroke they saw during the scribble. A drawing that's too perfect would kill the effect.",
      namePlaceholder: "Out name (e.g. Hearts)",
      nameLabel: "Out name",
      clear: "Clear",
      save: "Save out",
      empty: "No outs recorded: draw your first prediction above.",
      replay: "Replay",
      delete: "Delete",
    },
    mapping: {
      eyebrow: "The map",
      title: "Direction → out",
      intro:
        "The first edge you lift off the table decides the prediction. Different routines can use different outs: **Default** is the safety net for ambiguous gestures — always assign it.",
      routineSelectLabel: "Active routine",
      newRoutine: "New",
      deleteRoutine: "Delete",
      routineNameLabel: "Routine name",
      routineDefaultName: "Routine {n}",
      setBTitle: "Set B with touch",
      setBDesc:
        "A finger on the screen during the flip selects 4 more outs: you go from 4 to 8 predictions. The gesture is invisible.",
      animateTitle: "Animate the reveal",
      animateDesc:
        "The drawing recomposes stroke by stroke, as if you were writing it right now. When off (default), the out appears fully drawn.",
    },
    calibration: {
      eyebrow: "The fine-tuning",
      title: "Calibration",
      intro:
        "Every phone and every table are different. Adjust the thresholds, then verify in the test bench below: aim for at least 19 correct detections out of 20 before going on stage.",
      latch: "Latch angle",
      faceDownStability: "Face-down stability",
      invertX: "Invert left/right axis",
      invertY: "Invert top/bottom axis",
      ambiguousLabel: "Ambiguous gesture",
      ambiguousDesc:
        '"Wait" gives the gesture 50 ms to define itself; "Default" goes straight to the backup out.',
      wait: "Wait",
      defaultOption: "Default",
    },
    bench: {
      eyebrow: "The trial run",
      title: "Test bench",
      intro:
        "Practise the gesture on your own table, from all four directions, at least twenty times. Place the phone face down, wait a second, lift: here you see what the engine detects, in real time.",
      start: "Start the test bench",
      stop: "Stop",
      denied:
        "Sensor access denied. On iOS: Settings → Safari → Motion & Orientation, then try again from a tap.",
      unsupported:
        "This device doesn't expose motion sensors: try from your phone.",
      silentNoHttps:
        "No sensor data: the page is NOT on HTTPS and the browser blocks them. In development use `next dev --experimental-https` (or localhost); in production you need an https domain.",
      silentNoSensors:
        "No sensor data: this device doesn't expose them (or the browser blocks them). Try from your phone, on an https page.",
      running: "Test running",
      state: "state",
      tilt: "tilt",
      still: "still",
      touch: "touch",
      latch: "latch",
      ambiguous: "AMBIGUOUS",
      yes: "yes",
      no: "no",
      detections: "Detections ({count}):",
      noFlips: "No flip completed yet.",
      ambiguousToDefault: "Ambiguous → default",
      noOutMapped: "no out mapped",
      lastRunDeniedNote:
        "Note: on the game's last launch, sensor access was denied. On stage the game never fails: without sensors you can force the default out with a two-finger double-tap on the black screen.",
    },
  },
};

export default dict;
