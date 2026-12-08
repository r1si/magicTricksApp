import type { Dictionary } from "./it-IT";

// Español (Latinoamérica) — locale es-419.

const dict: Dictionary = {
  common: {
    appName: "Trucos de Magia",
    close: "Cerrar",
    back: "Volver",
    backToCollection: "Volver a la colección",
    keepSecret: "Guárdalo para ti.",
    defaultBadge: "default",
    comingSoon: "Próximamente",
    playGame: "Jugar a {title}",
  },

  language: {
    label: "Idioma",
    auto: "Automático (dispositivo)",
    menuLabel: "Elige el idioma",
  },

  home: {
    availableOne: "{count} juego disponible",
    availableOther: "{count} juegos disponibles",
    moreComing: "más en camino",
    secretsMenuLabel: "Secretos del mago",
    secretsMenuTitle: "Dossier del mago",
    secretsMenuItemHint: "Cómo funciona y cómo ejecutarlo",
  },

  offline: {
    title: "Sin conexión",
    body: "El telón está abajo por un instante. Vuelve a conectarte y la magia retoma justo donde la dejaste.",
  },

  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "La Predicción",
      subtitle: "El papel no miente",
    },
    "il-pensiero": { title: "El Pensamiento", subtitle: "" },
    "il-filo-invisibile": { title: "El Hilo Invisible", subtitle: "" },
  },

  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "La Predicción",
      subtitle: "Flip Force — la predicción de opción múltiple",
    },
  },

  acaanGame: {
    extractBox: "Extrae la cajita para comenzar.",
    phoneClock: {
      title: "Reloj del teléfono",
      body: "El valor sigue los segundos reales. Actívalos en el reloj de tu dispositivo para leerlos de un vistazo.",
      close: "Cerrar recordatorio",
    },
  },

  acaanSecret: {
    secretEyebrow: "El secreto",
    intro:
      "**Any Card At Any Number.** Para el espectador es un milagro: piensa una carta y, entre todas, es justo esa la que se voltea. En realidad tú controlas dos cosas, de manera invisible: el **palo** y el **valor**.",
    suitEyebrow: "Comando 1 — el palo",
    suitTitle: "El cuadrante",
    suitBody:
      "El espacio está dividido, idealmente, en cuatro cuadrantes. La posición del *primer* comando decide el palo de la carta. Si esa posición se lee sobre la carta o sobre la pantalla lo eliges más abajo, en **Modo de integración**.",
    suits: {
      hearts: "Corazones",
      diamonds: "Diamantes",
      clubs: "Tréboles",
      spades: "Picas",
    },
    quadrantPos: {
      topLeft: "Arriba · izquierda",
      topRight: "Arriba · derecha",
      bottomLeft: "Abajo · izquierda",
      bottomRight: "Abajo · derecha",
    },
    valueEyebrow: "Comando 2 — el valor",
    valueTitle: "Los segundos del reloj",
    valueBody:
      "Los segundos son un contador que parte de 0 (o el reloj real del teléfono, si así lo configuras). El valor de la carta sigue un mapeo cíclico en bloques de 20.",
    tableSeconds: "Segundos",
    tableCard: "Carta",
    valueRows: {
      zero: "Carta en blanco (el cero del ciclo)",
      aceToKing: "As … Rey (A, 2 … 10, J, Q, K)",
      joker: "Comodín",
      cycleRepeats: "As … Rey (el ciclo se repite)",
      aceToKingShort: "As … Rey",
    },
    ruleOfThumb:
      "Regla práctica: `valor = segundos mod 20`. `0` → carta en blanco, `1–13` → valor de la carta, `14–19` → Comodín. El mazo contiene 52 cartas, 2 comodines y 1 en blanco (55 en total).",
    routineEyebrow: "La rutina",
    executionTitle: "La ejecución",
    steps: [
      {
        t: "Abre el juego",
        d: "El contador de segundos parte de 0 y avanza. El reloj arriba a la izquierda parece un detalle inocente: es tu instrumento.",
      },
      {
        t: "Fija la carta",
        d: "Decide qué carta hacer aparecer — o guía al espectador hacia una que puedas cargar con comodidad.",
      },
      {
        t: "Carga el valor",
        d: "Espera el segundo justo. Para los valores 1–13 lee el segundo tal cual; en los bloques siguientes resta mentalmente 20 o 40. Para un Comodín elige un segundo en las franjas 14–20, 34–40 o 54–00.",
      },
      {
        t: "Carga el palo",
        d: "Da el comando del palo en el cuadrante correcto — sobre la carta o sobre la pantalla, según tu configuración. Solo cuenta el primero: los siguientes no cambian nada.",
      },
      {
        t: "Revela",
        d: "Doble toque sobre la carta — la de arriba del mazo o una ya repartida: se voltea y muestra exactamente la carta que cargaste.",
      },
    ],
    stageEyebrow: "Desde el escenario",
    tipsTitle: "Consejos de presentación",
    tips: [
      "El reloj es tu ancla: échale miradas al pasar, nunca lo mires fijo.",
      "Gana tiempo con la charla (patter): mientras hablas, esperas a que el segundo llegue al punto justo.",
      "El comando del palo debe verse natural: lo que cuenta es la posición del primer toque, no el gesto.",
      "Para que el espectador “elija” la carta, oriéntalo con preguntas e influye hacia un valor cómodo de cargar.",
      "Puedes voltear la carta de arriba del mazo o repartir cuantas quieras: la primera que voltees es la cargada.",
      "Discreción absoluta: nada de ensayos frente al público. La magia vive en el secreto.",
    ],
  },

  acaanSettings: {
    eyebrow: "Tu puesta en escena",
    title: "Modo de integración",
    intro:
      "Elige cómo dar los dos comandos — palo y valor — y qué reloj usar. La configuración queda guardada y vale para las próximas partidas.",
    start: {
      eyebrow: "El inicio",
      title: "Modo de partida",
      intro:
        "Cómo comienza el juego. Variar el inicio desvía la atención del espectador lejos del reloj.",
      deckLabel: "Mazo",
      deckDesc:
        "Se parte directamente del mazo sobre el fieltro (comportamiento clásico).",
      deckNote:
        "Comando 2 (valor): los segundos se fijan al inicio del deslizamiento de la primera carta — como hasta ahora.",
      boxLabel: "Cajita",
      boxDesc:
        "El mazo comienza dentro de la caja abierta; el espectador lo extrae deslizando hacia abajo.",
      boxNote:
        "Comando 2 (valor): los segundos se fijan en el deslizamiento con que extraes la caja. Justo después, el reloj y la salida desaparecen por el resto de la partida.",
    },
    quadrant: {
      eyebrow: "Comando 1 — el palo",
      title: "Cuadrante de referencia",
      intro: "Dónde leer los cuatro cuadrantes que fijan el palo de la carta.",
      cardLabel: "Carta",
      cardDesc:
        "El palo nace del punto donde tocas la primera carta. Cuenta al completar el deslizamiento o con el doble toque.",
      screenLabel: "Pantalla",
      screenDesc:
        "El palo nace del cuadrante de la pantalla en el primer toque: una vez presionado, la elección está hecha.",
      captionCard: "Carta — dónde tocas sobre el mazo",
      captionScreen: "Pantalla — cuadrante del primer toque",
    },
    time: {
      eyebrow: "Comando 2 — el valor",
      title: "Tiempo",
      body: "Los segundos que fijan el valor se bloquean siempre al inicio del gesto — el instante que tú eliges — y valen solo si completas el gesto. El momento exacto depende del modo de partida: en **mazo** es el inicio del deslizamiento de la primera carta; en **cajita** es el deslizamiento con que extraes la caja.",
    },
    clock: {
      eyebrow: "El instrumento",
      title: "Reloj",
      intro: "Qué reloj proporciona los segundos del valor.",
      appLabel: "En la app",
      appDesc:
        "Contador discreto arriba a la izquierda. El juego intenta ir a pantalla completa.",
      phoneLabel: "Teléfono",
      phoneDesc: "El valor sigue los segundos reales del reloj del sistema.",
      phoneNote:
        "Recuerda activar los segundos en el reloj de tu dispositivo: sin ellos, no puedes leer el valor.",
    },
  },

  flipForceGame: {
    introEyebrow: "El juego",
    introBody:
      "Escribe tu predicción en una hoja, deja el teléfono boca abajo y deja que el espectador elija. El papel no miente.",
    start: "Comenzar",
  },

  flipForceSecret: {
    secretEyebrow: "El secreto",
    intro:
      "Garabateas una predicción, dejas el teléfono boca abajo, el espectador hace una elección libre — y en la hoja está justo esa. En realidad la hoja en escena es puro teatro: la app guarda **varias predicciones predibujadas** (los *outs*) y elige cuál mostrar según la **dirección desde la que levantas el teléfono**. El gesto más natural del mundo es el único comando secreto.",
    methodEyebrow: "El comando",
    methodTitle: "El primer borde",
    methodBody:
      "Mientras el teléfono descansa sobre la mesa, los sensores se calibran y esperan. En el instante en que la inclinación supera el umbral, la dirección queda **fijada para siempre**: puedes completar el gesto como quieras, girarlo, dudar — ya nada cambia. Un toque con el pulgar durante el flip (si activas el set B) duplica los outs: de 4 a 8, con un gesto invisible.",
    edgeTop: "Borde superior",
    edgeRight: "Borde derecho",
    edgeBottom: "Borde inferior",
    edgeLeft: "Borde izquierdo",
    faceDown: "boca abajo",
    edgeCaption:
      "Solo cuenta el *primer* borde que se despega de la mesa. Verifica (y si hace falta invierte) los ejes en el banco de pruebas.",
    routineEyebrow: "La rutina",
    executionTitle: "La ejecución",
    steps: [
      {
        t: "Garabatea la predicción",
        d: "Abre el juego y dibuja algo con aire concentrado. Es puro teatro: la app lo descarta todo. No exageres — lo que dibujes aquí marca el ritmo del dibujo que aparecerá.",
      },
      {
        t: "Cierra con el gesto enmascarado",
        d: "Doble toque con dos dedos sobre la hoja (como alternativa: doble toque en la esquina inferior derecha, como si guardaras). El dibujo queda congelado un instante.",
      },
      {
        t: "Deja el teléfono boca abajo",
        d: 'Mientras lo volteas, la pantalla se funde a negro total: por los bordes no se filtra luz. Espera un segundo a que el teléfono "se asiente" — los sensores se calibran solos sobre la mesa.',
      },
      {
        t: "Haz que se haga la elección",
        d: "El espectador elige libremente entre las opciones de tu rutina. Tú a esta altura solo necesitas saber una cosa: desde qué borde levantarás el teléfono.",
      },
      {
        t: "Levanta desde el borde correcto",
        d: "SOLO cuenta el primer borde que se despega de la mesa: apenas superas el ángulo de umbral la elección queda fijada y el resto del gesto ya no cambia nada. Sé decidido, no teatral.",
      },
      {
        t: "Muestra la hoja",
        d: "Con el teléfono volteado, el dibujo aparece en el bloc de notas. Ningún botón, ningún menú: puedes dejar el teléfono en manos del público. Para volver a empezar: mantén presionada una esquina por 3 segundos.",
      },
    ],
    stageEyebrow: "Desde el escenario",
    tipsTitle: "Consejos de presentación",
    tips: [
      "Cuatro outs cubren casi todas las rutinas (4 símbolos ESP, 4 palos, 4 objetos sobre la mesa). Construye la presentación en torno a 4 opciones antes de activar el set B.",
      'Asigna siempre el out de Default y prepara una frase para jugarlo ("mi predicción era justo sobre lo primero que pensaste..."): es la red de seguridad de los gestos ambiguos.',
      "Levantar el teléfono recto hacia arriba es el gesto ambiguo por definición: úsalo a propósito cuando QUIERAS el out de default.",
      'Si la revelación es incorrecta tienes 2 segundos: sacude el teléfono, la pantalla vuelve a negro ("espera, todavía no"), apóyalo y repite el flip. Solo para emergencias.',
      "Mesa rígida > mantel blando: sobre lo blando sube el ángulo de latch unos grados y practica más.",
      "Discreción absoluta: el banco de pruebas se usa en casa, nunca frente al público.",
    ],
    checklistEyebrow: "Antes de salir a escena",
    checklistTitle: "Checklist",
    checklist: [
      'No molestar activado: una notificación en la pantalla "negra" es el fin del truco.',
      "Brillo alto y fijo (nada de atenuación automática a mitad de la revelación).",
      "Bloqueo automático: la app se encarga de mantener la pantalla encendida, pero evita fundas que presionen los botones.",
      "Al menos 20 flips de prueba en la mesa de la función: 19 de 20 o mejor, si no, recalibra.",
      "Batería por encima del 20%: el ahorro de energía puede ralentizar los sensores.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Borde superior",
      RIGHT: "Borde derecho",
      BOTTOM: "Borde inferior",
      LEFT: "Borde izquierdo",
    },
    plusTouch: "+ toque",
    defaultTrigger: "Default (gesto ambiguo)",
    outs: {
      eyebrow: "Las predicciones",
      title: "Tus outs",
      intro:
        "Dibuja cada predicción con tu propia mano: en la revelación el público debe reconocer el mismo trazo que vio durante el garabato. Un dibujo demasiado perfecto mataría el efecto.",
      namePlaceholder: "Nombre del out (ej. Corazones)",
      nameLabel: "Nombre del out",
      clear: "Limpiar",
      save: "Guardar out",
      empty: "Ningún out registrado: dibuja la primera predicción aquí arriba.",
      replay: "Repetir",
      delete: "Eliminar",
    },
    mapping: {
      eyebrow: "El mapa",
      title: "Dirección → out",
      intro:
        "El primer borde que despegas de la mesa decide la predicción. Rutinas distintas pueden usar outs distintos: **Default** es la red de seguridad para los gestos ambiguos — asígnala siempre.",
      routineSelectLabel: "Rutina activa",
      newRoutine: "Nueva",
      deleteRoutine: "Eliminar",
      routineNameLabel: "Nombre de la rutina",
      routineDefaultName: "Rutina {n}",
      setBTitle: "Set B con el toque",
      setBDesc:
        "Un dedo sobre la pantalla durante el flip selecciona otros 4 outs: pasas de 4 a 8 predicciones. El gesto es invisible.",
      animateTitle: "Anima la revelación",
      animateDesc:
        "El dibujo se recompone trazo a trazo, como si lo estuvieras escribiendo ahora. Desactivada (default), el out aparece de inmediato ya completo.",
    },
    calibration: {
      eyebrow: "La puesta a punto",
      title: "Calibración",
      intro:
        "Cada teléfono y cada mesa son distintos. Ajusta los umbrales y luego verifica en el banco de pruebas aquí abajo: apunta a al menos 19 detecciones correctas de 20 antes de salir a escena.",
      latch: "Ángulo de latch",
      faceDownStability: "Estabilidad boca abajo",
      invertX: "Invertir eje derecha/izquierda",
      invertY: "Invertir eje arriba/abajo",
      ambiguousLabel: "Gesto ambiguo",
      ambiguousDesc:
        '"Esperar" le da 50 ms al gesto para definirse; "Default" va directo al out de reserva.',
      wait: "Esperar",
      defaultOption: "Default",
    },
    bench: {
      eyebrow: "El ensayo",
      title: "Banco de pruebas",
      intro:
        "Practica el gesto en tu propia mesa, desde las cuatro direcciones, al menos veinte veces. Deja el teléfono boca abajo, espera un segundo, levanta: aquí ves lo que detecta el motor, en tiempo real.",
      start: "Iniciar el banco de pruebas",
      stop: "Detener",
      denied:
        "Acceso a los sensores denegado. En iOS: Configuración → Safari → Movimiento y orientación, luego reintenta desde un toque.",
      unsupported:
        "Este dispositivo no expone los sensores de movimiento: prueba desde el teléfono.",
      silentNoHttps:
        "Sin datos de los sensores: la página NO está en HTTPS y el navegador los bloquea. En desarrollo usa `next dev --experimental-https` (o localhost); en producción se necesita un dominio https.",
      silentNoSensors:
        "Sin datos de los sensores: este dispositivo no los expone (o el navegador los bloquea). Prueba desde el teléfono, en una página https.",
      running: "Prueba en curso",
      state: "estado",
      tilt: "tilt",
      still: "quieto",
      touch: "toque",
      latch: "latch",
      ambiguous: "AMBIGUO",
      yes: "sí",
      no: "no",
      detections: "Detecciones ({count}):",
      noFlips: "Todavía ningún flip completado.",
      ambiguousToDefault: "Ambiguo → default",
      noOutMapped: "ningún out mapeado",
      lastRunDeniedNote:
        "Nota: en el último inicio del juego el acceso a los sensores figuraba denegado. En escena el juego nunca falla: sin sensores puedes forzar el out de default con un doble toque de dos dedos sobre la pantalla negra.",
    },
  },
};

export default dict;
