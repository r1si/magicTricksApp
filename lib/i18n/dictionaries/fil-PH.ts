import type { Dictionary } from "./it-IT";

// Filipino (fil-PH) — Taglish na natural sa modernong apps.

const dict: Dictionary = {
  common: {
    appName: "Mga Salamangka",
    close: "Isara",
    back: "Bumalik",
    backToCollection: "Balik sa koleksyon",
    keepSecret: "Sa'yo lang ito.",
    defaultBadge: "default",
    comingSoon: "Malapit na",
    playGame: "Laruin ang {title}",
  },

  language: {
    label: "Wika",
    auto: "Awtomatiko (device)",
    menuLabel: "Pumili ng wika",
  },

  home: {
    availableOne: "{count} larong puwedeng laruin",
    availableOther: "{count} larong puwedeng laruin",
    moreComing: "may kasunod pa",
    secretsMenuLabel: "Mga sikreto ng salamangkero",
    secretsMenuTitle: "Dossier ng salamangkero",
    secretsMenuItemHint: "Paano ito gumagana at paano itanghal",
  },

  offline: {
    title: "Walang koneksyon",
    body: "Nakababa sandali ang telon. Bumalik ka online at magpapatuloy ang mahika mula mismo sa iniwan mo.",
  },

  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Ang Prediksyon",
      subtitle: "Hindi nagsisinungaling ang papel",
    },
    "il-pensiero": { title: "Ang Naiisip", subtitle: "" },
    "il-filo-invisibile": { title: "Ang Di-Nakikitang Sinulid", subtitle: "" },
  },

  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Ang Prediksyon",
      subtitle: "Flip Force — ang multiple-choice na prediksyon",
    },
  },

  acaanGame: {
    extractBox: "Hugutin ang kahon ng baraha para magsimula.",
    phoneClock: {
      title: "Orasan ng telepono",
      body: "Sumusunod ang value sa totoong segundo. I-on ang segundo sa orasan ng device mo para mabasa mo ito sa isang sulyap.",
      close: "Isara ang paalala",
    },
  },

  acaanSecret: {
    secretEyebrow: "Ang sikreto",
    intro:
      "**Any Card At Any Number.** Para sa manonood, himala ito: mag-iisip siya ng baraha at, sa lahat ng iyon, iyon mismo ang babaligtad. Ang totoo, dalawang bagay ang kontrolado mo nang palihim: ang **suit** at ang **value**.",
    suitEyebrow: "Senyas 1 — ang suit",
    suitTitle: "Ang quadrant",
    suitBody:
      "Nahahati ang espasyo, sa isip, sa apat na quadrant. Ang posisyon ng *unang* senyas ang nagpapasya ng suit ng baraha. Kung sa baraha o sa screen babasahin ang posisyong iyon, ikaw ang pipili sa ibaba, sa **Integration mode**.",
    suits: {
      hearts: "Hearts",
      diamonds: "Diamonds",
      clubs: "Clubs",
      spades: "Spades",
    },
    quadrantPos: {
      topLeft: "Itaas · kaliwa",
      topRight: "Itaas · kanan",
      bottomLeft: "Ibaba · kaliwa",
      bottomRight: "Ibaba · kanan",
    },
    valueEyebrow: "Senyas 2 — ang value",
    valueTitle: "Ang segundo ng orasan",
    valueBody:
      "Isang counter na nagsisimula sa 0 ang segundo (o ang totoong orasan ng telepono, kung itatakda mo). Sumusunod ang value ng baraha sa paulit-ulit na mapping na tig-20 ang bawat bloke.",
    tableSeconds: "Segundo",
    tableCard: "Baraha",
    valueRows: {
      zero: "Blankong card (ang zero ng cycle)",
      aceToKing: "Alas … Hari (A, 2 … 10, J, Q, K)",
      joker: "Joker",
      cycleRepeats: "Alas … Hari (uulit ang cycle)",
      aceToKingShort: "Alas … Hari",
    },
    ruleOfThumb:
      "Praktikal na tuntunin: `value = seconds mod 20`. `0` → blankong card, `1–13` → value ng baraha, `14–19` → Joker. May 52 baraha, 2 joker at 1 blanko ang deck (55 lahat).",
    routineEyebrow: "Ang routine",
    executionTitle: "Ang pagtatanghal",
    steps: [
      {
        t: "Buksan ang laro",
        d: "Magsisimula sa 0 ang counter ng segundo at aakyat. Mukhang inosenteng detalye ang orasan sa kaliwang itaas: iyan ang instrumento mo.",
      },
      {
        t: "Pagpasyahan ang baraha",
        d: "Magpasya kung aling baraha ang palilitawin — o gabayan ang manonood patungo sa isang komportable mong mai-lo-load.",
      },
      {
        t: "I-load ang value",
        d: "Hintayin ang tamang segundo. Para sa value na 1–13, basahin ang segundo nang ganoon mismo; sa mga susunod na bloke, magbawas sa isip ng 20 o 40. Para sa Joker, pumili ng segundo sa banda ng 14–20, 34–40 o 54–00.",
      },
      {
        t: "I-load ang suit",
        d: "Ibigay ang senyas ng suit sa tamang quadrant — sa baraha o sa screen, ayon sa settings mo. Ang una lang ang may bilang: wala nang binabago ang mga susunod na pindot.",
      },
      {
        t: "Ibunyag",
        d: "I-double-tap ang isang baraha — ang nasa ibabaw ng deck o isang naipamigay na: babaligtad ito at ipapakita nang eksakto ang barahang ni-load mo.",
      },
    ],
    stageEyebrow: "Mula sa entablado",
    tipsTitle: "Mga tip sa pagtatanghal",
    tips: [
      "Ang orasan ang angkla mo: sulyapan lang ito nang palihim, huwag titigan.",
      "Bumili ng oras gamit ang patter: habang nagsasalita ka, hinihintay mo ang segundong umabot sa tamang punto.",
      "Dapat mukhang natural ang senyas ng suit: ang posisyon ng unang dampi ang may bilang, hindi ang galaw.",
      "Para “mapili” ng manonood ang baraha, akayin siya sa mga tanong at impluwensiyahan patungo sa value na madaling i-load.",
      "Puwede mong baligtarin ang barahang nasa ibabaw ng deck o maghugot ng kahit ilan: ang unang babaligtarin mo ang siyang naka-load.",
      "Ganap na diskresyon: walang ensayo sa harap ng audience. Nabubuhay ang mahika sa lihim.",
    ],
  },

  acaanSettings: {
    eyebrow: "Ang setup mo sa eksena",
    title: "Integration mode",
    intro:
      "Piliin kung paano ibibigay ang dalawang senyas — suit at value — at kung aling orasan ang gagamitin. Nase-save ang settings at gagamitin sa mga susunod mong laro.",
    start: {
      eyebrow: "Ang simula",
      title: "Mode ng pagsisimula",
      intro:
        "Kung paano magsisimula ang laro. Ang pagpapalit-palit ng simula ay naglalayo ng atensyon ng manonood sa orasan.",
      deckLabel: "Deck",
      deckDesc:
        "Diretso kang magsisimula sa deck sa ibabaw ng felt (ang klasikong takbo).",
      deckNote:
        "Senyas 2 (value): nakakandado ang segundo sa simula ng swipe ng unang baraha — gaya ng dati.",
      boxLabel: "Kahon ng baraha",
      boxDesc:
        "Nagsisimula ang deck sa loob ng bukas na kahon; hinuhugot ito ng manonood sa pamamagitan ng swipe pababa.",
      boxNote:
        "Senyas 2 (value): nakakandado ang segundo sa swipe na humuhugot sa kahon. Pagkatapos nito, mawawala ang orasan at ang exit sa buong natitirang laro.",
    },
    quadrant: {
      eyebrow: "Senyas 1 — ang suit",
      title: "Reference na quadrant",
      intro:
        "Kung saan babasahin ang apat na quadrant na nagtatakda ng suit ng baraha.",
      cardLabel: "Baraha",
      cardDesc:
        "Nagmumula ang suit sa kung saan mo dinampian ang unang baraha. Bibilangin ito kapag nakumpleto ang swipe, o sa double-tap.",
      screenLabel: "Screen",
      screenDesc:
        "Nagmumula ang suit sa quadrant ng screen sa unang dampi: sa sandaling naipindot, tapos na ang pili.",
      captionCard: "Baraha — kung saan ka dumadampi sa deck",
      captionScreen: "Screen — quadrant ng unang dampi",
    },
    time: {
      eyebrow: "Senyas 2 — ang value",
      title: "Timing",
      body: "Ang segundong nagtatakda ng value ay laging nakakandado sa simula ng galaw — ang sandaling pipiliin mo — at bibilangin lang kung makukumpleto mo ang galaw. Nakadepende ang eksaktong sandali sa mode ng pagsisimula: sa **deck**, ito ang simula ng swipe ng unang baraha; sa **kahon ng baraha**, ito ang swipe na humuhugot sa kahon.",
    },
    clock: {
      eyebrow: "Ang instrumento",
      title: "Orasan",
      intro: "Aling orasan ang magbibigay ng segundo para sa value.",
      appLabel: "Sa app",
      appDesc:
        "Isang diskretong counter sa kaliwang itaas. Susubukan ng larong mag-full screen.",
      phoneLabel: "Telepono",
      phoneDesc: "Sumusunod ang value sa totoong segundo ng orasan ng system.",
      phoneNote:
        "Tandaang i-on ang segundo sa orasan ng device mo: kung wala ito, hindi mo mababasa ang value.",
    },
  },

  flipForceGame: {
    introEyebrow: "Ang laro",
    introBody:
      "Isulat ang prediksyon mo sa papel, itaob ang telepono, at hayaang pumili ang manonood. Hindi nagsisinungaling ang papel.",
    start: "Simulan",
  },

  flipForceSecret: {
    secretEyebrow: "Ang sikreto",
    intro:
      "Magkukunwari kang gumuguhit ng prediksyon, itataob mo ang telepono, malayang pipili ang manonood — at nasa papel iyon mismo. Ang totoo, purong teatro ang papel sa eksena: nag-iingat ang app ng **ilang prediksyong pauna nang iginuhit** (ang mga *out*) at pinipili nito kung alin ang ipapakita batay sa **direksyon kung saan mo bubuhatin ang telepono**. Ang pinakanatural na galaw sa mundo ang tanging lihim na senyas.",
    methodEyebrow: "Ang senyas",
    methodTitle: "Ang unang gilid",
    methodBody:
      "Habang nakapatong ang telepono sa mesa, nagka-calibrate at naghihintay ang mga sensor. Sa sandaling lumampas ang tagilid sa threshold, **tuluyan nang nakakandado** ang direksyon: puwede mong tapusin ang galaw kahit paano, ikutin ito, mag-alinlangan — wala nang magbabago. Ang isang dampi ng hinlalaki habang nagfli-flip (kapag naka-on ang set B) ay nagdodoble ng mga out: mula 4 papuntang 8, sa isang galaw na hindi nakikita.",
    edgeTop: "Itaas na gilid",
    edgeRight: "Kanang gilid",
    edgeBottom: "Ibabang gilid",
    edgeLeft: "Kaliwang gilid",
    faceDown: "nakataob",
    edgeCaption:
      "Ang *unang* gilid lang na umaangat sa mesa ang may bilang. Suriin (at kung kailangan, baligtarin) ang mga axis sa test bench.",
    routineEyebrow: "Ang routine",
    executionTitle: "Ang pagtatanghal",
    steps: [
      {
        t: "I-scribble ang prediksyon",
        d: "Buksan ang laro at gumuhit ng kung ano nang may mukhang seryoso. Purong teatro ito: itinatapon ng app ang lahat. Huwag mag-over — ang iginuguhit mo rito ang magtatakda ng bilis ng guhit na lilitaw.",
      },
      {
        t: "Isara gamit ang nakatagong galaw",
        d: "Double-tap gamit ang dalawang daliri sa papel (alternatibo: double-tap sa kanang ibabang sulok, na parang nagse-save ka). Mananatiling nakapirmi sandali ang guhit.",
      },
      {
        t: "Itaob ang telepono",
        d: 'Habang binabaligtad mo ito, kukupas ang screen sa purong itim: walang liwanag na tatagos sa mga gilid. Bigyan ito ng isang segundo para "manahimik" — nagka-calibrate mag-isa ang mga sensor sa mesa.',
      },
      {
        t: "Ipagawa ang pagpili",
        d: "Malayang pipili ang manonood mula sa mga opsyon ng routine mo. Isa na lang ang kailangan mong malaman: mula saang gilid mo bubuhatin ang telepono.",
      },
      {
        t: "Buhatin mula sa tamang gilid",
        d: "Ang UNANG gilid LANG na umaangat sa mesa ang may bilang: sa sandaling lumampas ka sa threshold na anggulo, nakakandado na ang pili at wala nang binabago ang natitirang galaw. Maging tiyak, hindi madrama.",
      },
      {
        t: "Ipakita ang papel",
        d: "Kapag nakabaligtad na ang telepono, lilitaw ang guhit sa notepad. Walang button, walang menu: puwede mong iabot ang telepono sa audience. Para magsimulang muli: pindutin nang matagal ang isang sulok nang 3 segundo.",
      },
    ],
    stageEyebrow: "Mula sa entablado",
    tipsTitle: "Mga tip sa pagtatanghal",
    tips: [
      "Sapat na ang apat na out para sa halos lahat ng routine (4 na simbolo ng ESP, 4 na suit, 4 na bagay sa mesa). Ibuo ang presentasyon sa paligid ng 4 na pipilian bago i-on ang set B.",
      'Laging italaga ang Default na out at maghanda ng linyang pambitaw dito ("ang prediksyon ko ay tungkol mismo sa unang bagay na naisip mo..."): ito ang safety net ng mga malabong galaw.',
      "Ang pagbuhat ng telepono nang tuwid pataas ang siyang malabong galaw: sadyain ito kapag GUSTO mo ang default na out.",
      'Kung mali ang reveal, may 2 segundo ka: alugin ang telepono, babalik sa itim ang screen ("sandali, hindi pa"), ipatong muli at ulitin ang flip. Pang-emergency lang.',
      "Matigas na mesa > malambot na mantel: sa malambot, itaas ang latch na anggulo nang ilang degree at mag-ensayo pa.",
      "Ganap na diskresyon: sa bahay ginagamit ang test bench, hindi kailanman sa harap ng audience.",
    ],
    checklistEyebrow: "Bago umakyat sa entablado",
    checklistTitle: "Checklist",
    checklist: [
      'Naka-on ang Do Not Disturb: isang notification sa "itim" na screen ang katapusan ng trick.',
      "Mataas at nakapirming brightness (walang auto-dim sa kalagitnaan ng reveal).",
      "Auto-lock: aasikasuhin ng app na panatilihing bukas ang screen, pero iwasan ang mga case na nakadidiin sa mga button.",
      "Hindi bababa sa 20 ensayong flip sa mismong mesa ng gabing iyon: 19 sa 20 o mas maganda, kung hindi ay mag-recalibrate.",
      "Baterya na lampas 20%: maaaring pabagalin ng power saving ang mga sensor.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Itaas na gilid",
      RIGHT: "Kanang gilid",
      BOTTOM: "Ibabang gilid",
      LEFT: "Kaliwang gilid",
    },
    plusTouch: "+ touch",
    defaultTrigger: "Default (malabong galaw)",
    outs: {
      eyebrow: "Ang mga prediksyon",
      title: "Ang mga out mo",
      intro:
        "Iguhit ang bawat prediksyon gamit ang sarili mong sulat-kamay: sa reveal, dapat makilala ng audience ang parehong hagod na nakita nila habang nag-i-scribble ka. Papatayin ng masyadong perpektong guhit ang epekto.",
      namePlaceholder: "Pangalan ng out (hal. Hearts)",
      nameLabel: "Pangalan ng out",
      clear: "Burahin",
      save: "I-save ang out",
      empty:
        "Wala pang naka-record na out: iguhit ang unang prediksyon mo sa itaas.",
      replay: "Replay",
      delete: "Tanggalin",
    },
    mapping: {
      eyebrow: "Ang mapa",
      title: "Direksyon → out",
      intro:
        "Ang unang gilid na iaangat mo sa mesa ang magpapasya ng prediksyon. Puwedeng gumamit ng magkakaibang out ang magkakaibang routine: ang **Default** ang safety net para sa mga malabong galaw — laging italaga ito.",
      routineSelectLabel: "Aktibong routine",
      newRoutine: "Bago",
      deleteRoutine: "Tanggalin",
      routineNameLabel: "Pangalan ng routine",
      routineDefaultName: "Routine {n}",
      setBTitle: "Set B gamit ang touch",
      setBDesc:
        "Isang daliri sa screen habang nagfli-flip ang pumipili ng 4 pang out: mula 4 ay magiging 8 na prediksyon. Hindi nakikita ang galaw.",
      animateTitle: "I-animate ang reveal",
      animateDesc:
        "Nabubuo muli ang guhit nang hagod-hagod, na para bang isinusulat mo ito ngayon mismo. Kapag naka-off (default), lilitaw agad nang buo ang out.",
    },
    calibration: {
      eyebrow: "Ang fine-tuning",
      title: "Calibration",
      intro:
        "Magkaiba ang bawat telepono at bawat mesa. I-adjust ang mga threshold, pagkatapos ay i-verify sa test bench sa ibaba: asintahin ang hindi bababa sa 19 tamang detection sa 20 bago umakyat sa entablado.",
      latch: "Latch na anggulo",
      faceDownStability: "Katatagan habang nakataob",
      invertX: "Baligtarin ang axis na kaliwa/kanan",
      invertY: "Baligtarin ang axis na itaas/ibaba",
      ambiguousLabel: "Malabong galaw",
      ambiguousDesc:
        '"Maghintay" ay nagbibigay ng 50 ms para tumiyak ang galaw; "Default" ay dumidiretso sa reserbang out.',
      wait: "Maghintay",
      defaultOption: "Default",
    },
    bench: {
      eyebrow: "Ang pagsubok",
      title: "Test bench",
      intro:
        "Ensayuhin ang galaw sa sarili mong mesa, mula sa lahat ng apat na direksyon, nang hindi bababa sa dalawampung beses. Itaob ang telepono, maghintay ng isang segundo, buhatin: makikita mo rito kung ano ang nade-detect ng engine, sa real time.",
      start: "Simulan ang test bench",
      stop: "Ihinto",
      denied:
        "Tinanggihan ang access sa mga sensor. Sa iOS: Settings → Safari → Motion & Orientation, pagkatapos ay subukan ulit mula sa isang tap.",
      unsupported:
        "Walang motion sensor na inilalantad ang device na ito: subukan sa telepono mo.",
      silentNoHttps:
        "Walang data mula sa mga sensor: HINDI naka-HTTPS ang page kaya hinaharangan sila ng browser. Sa development, gamitin ang `next dev --experimental-https` (o localhost); sa production, kailangan ng https na domain.",
      silentNoSensors:
        "Walang data mula sa mga sensor: hindi sila inilalantad ng device na ito (o hinaharangan ng browser). Subukan sa telepono mo, sa isang https na page.",
      running: "Tumatakbo ang test",
      state: "estado",
      tilt: "tilt",
      still: "nakapirmi",
      touch: "touch",
      latch: "latch",
      ambiguous: "MALABO",
      yes: "oo",
      no: "hindi",
      detections: "Mga detection ({count}):",
      noFlips: "Wala pang nakukumpletong flip.",
      ambiguousToDefault: "Malabo → default",
      noOutMapped: "walang out na naka-map",
      lastRunDeniedNote:
        "Paalala: sa huling pagbukas ng laro, tinanggihan ang access sa mga sensor. Sa entablado, hindi kailanman nabibigo ang laro: kung walang sensor, puwede mong pilitin ang default na out gamit ang double-tap na may dalawang daliri sa itim na screen.",
    },
  },
};

export default dict;
