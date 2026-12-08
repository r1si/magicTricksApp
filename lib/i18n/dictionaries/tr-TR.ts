import type { Dictionary } from "./it-IT";

// Türkçe (tr-TR).

const dict: Dictionary = {
  common: {
    appName: "Sihirbazlık Numaraları",
    close: "Kapat",
    back: "Geri dön",
    backToCollection: "Koleksiyona dön",
    keepSecret: "Bunu kendine sakla.",
    defaultBadge: "varsayılan",
    comingSoon: "Yakında",
    playGame: "{title} oyununu oyna",
  },

  language: {
    label: "Dil",
    auto: "Otomatik (cihaz)",
    menuLabel: "Dil seç",
  },

  home: {
    availableOne: "{count} oyun mevcut",
    availableOther: "{count} oyun mevcut",
    moreComing: "yenileri yolda",
    secretsMenuLabel: "Sihirbazın sırları",
    secretsMenuTitle: "Sihirbazın dosyası",
    secretsMenuItemHint: "Nasıl çalışır ve nasıl sunulur",
  },

  offline: {
    title: "Bağlantı yok",
    body: "Perde bir anlığına indi. Yeniden çevrimiçi ol, sihir tam kaldığı yerden devam etsin.",
  },

  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Kehanet",
      subtitle: "Kâğıt yalan söylemez",
    },
    "il-pensiero": { title: "Düşünce", subtitle: "" },
    "il-filo-invisibile": { title: "Görünmez İp", subtitle: "" },
  },

  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Kehanet",
      subtitle: "Flip Force — çok seçenekli kehanet",
    },
  },

  acaanGame: {
    extractBox: "Başlamak için kutucuğu çekip çıkar.",
    phoneClock: {
      title: "Telefon saati",
      body: "Değer gerçek saniyeleri takip eder. Bir bakışta okuyabilmek için cihazının saatinde saniyeleri etkinleştir.",
      close: "Hatırlatmayı kapat",
    },
  },

  acaanSecret: {
    secretEyebrow: "Sır",
    intro:
      "**Any Card At Any Number.** İzleyici için bu bir mucize: bir kart düşünür ve hepsinin arasından tam da o kart ters döner. Gerçekteyse iki şeyi görünmez biçimde sen kontrol edersin: **renk** ve **değer**.",
    suitEyebrow: "Komut 1 — renk",
    suitTitle: "Çeyrek bölge",
    suitBody:
      "Alan, ideal olarak dört çeyrek bölgeye ayrılır. *İlk* komutun konumu kartın rengini belirler. Bu konumun kart üzerinden mi yoksa ekran üzerinden mi okunacağını aşağıda, **Entegrasyon modu** bölümünde seçersin.",
    suits: {
      hearts: "Kupa",
      diamonds: "Karo",
      clubs: "Sinek",
      spades: "Maça",
    },
    quadrantPos: {
      topLeft: "Üst · sol",
      topRight: "Üst · sağ",
      bottomLeft: "Alt · sol",
      bottomRight: "Alt · sağ",
    },
    valueEyebrow: "Komut 2 — değer",
    valueTitle: "Saatin saniyeleri",
    valueBody:
      "Saniyeler 0'dan başlayan bir sayaçtır (ya da öyle ayarlarsan, telefonun gerçek saati). Kartın değeri 20'lik bloklar hâlinde döngüsel bir eşlemeyi izler.",
    tableSeconds: "Saniye",
    tableCard: "Kart",
    valueRows: {
      zero: "Boş kart (döngünün sıfırı)",
      aceToKing: "As … Papaz (A, 2 … 10, J, Q, K)",
      joker: "Joker",
      cycleRepeats: "As … Papaz (döngü tekrar eder)",
      aceToKingShort: "As … Papaz",
    },
    ruleOfThumb:
      "Pratik kural: `değer = saniye mod 20`. `0` → boş kart, `1–13` → kartın değeri, `14–19` → Joker. Destede 52 kart, 2 joker ve 1 boş kart bulunur (toplam 55).",
    routineEyebrow: "Rutin",
    executionTitle: "İcra",
    steps: [
      {
        t: "Oyunu aç",
        d: "Saniye sayacı 0'dan başlar ve ilerler. Sol üstteki saat masum bir ayrıntı gibi görünür: oysa senin enstrümanın.",
      },
      {
        t: "Kartı belirle",
        d: "Hangi kartın görüneceğine karar ver — ya da izleyiciyi rahatça yükleyebileceğin bir karta doğru yönlendir.",
      },
      {
        t: "Değeri yükle",
        d: "Doğru saniyeyi bekle. 1–13 değerleri için saniyeyi olduğu gibi oku; sonraki bloklarda zihninden 20 ya da 40 çıkar. Joker için 14–20, 34–40 veya 54–00 aralıklarından bir saniye seç.",
      },
      {
        t: "Rengi yükle",
        d: "Renk komutunu doğru çeyrek bölgede ver — ayarlarına göre kart üzerinde ya da ekranda. Yalnızca ilki sayılır: sonraki dokunuşlar hiçbir şeyi değiştirmez.",
      },
      {
        t: "Açığa çıkar",
        d: "Bir karta çift dokun — destenin en üstündekine ya da önceden dağıtılmış birine: kart ters döner ve tam olarak yüklediğin kartı gösterir.",
      },
    ],
    stageEyebrow: "Sahneden",
    tipsTitle: "Sunum ipuçları",
    tips: [
      "Saat senin çapan: ona kaçamak bakışlar at, asla gözünü dikme.",
      "Konuşmayla (patter) zaman kazan: sen konuşurken, saniyenin doğru noktaya gelmesini beklersin.",
      "Renk komutu doğal görünmeli: önemli olan ilk dokunuşun konumu, jestin kendisi değil.",
      "İzleyiciye kartı “seçtirmek” için onu sorularla yönlendir ve yüklemesi kolay bir değere doğru etkile.",
      "En üstteki kartı çevirebilir ya da istediğin kadar kart sıyırabilirsin: çevirdiğin ilk kart, yüklediğin karttır.",
      "Mutlak ketumluk: seyirci önünde prova yok. Sihir, gizlilikte yaşar.",
    ],
  },

  acaanSettings: {
    eyebrow: "Senin sahnelemen",
    title: "Entegrasyon modu",
    intro:
      "İki komutu — renk ve değer — nasıl vereceğini ve hangi saati kullanacağını seç. Ayarlar kaydedilir ve sonraki oyunlarında geçerli olur.",
    start: {
      eyebrow: "Açılış",
      title: "Başlangıç modu",
      intro:
        "Oyunun nasıl başlayacağı. Açılışı değiştirmek, izleyicinin dikkatini saatten uzaklaştırır.",
      deckLabel: "Deste",
      deckDesc: "Doğrudan çuha üzerindeki desteden başlanır (klasik davranış).",
      deckNote:
        "Komut 2 (değer): saniyeler, ilk kartın kaydırması başladığı anda sabitlenir — şimdiye kadar olduğu gibi.",
      boxLabel: "Kutucuk",
      boxDesc:
        "Deste açık kutunun içinde başlar; izleyici aşağı doğru bir kaydırmayla onu çekip çıkarır.",
      boxNote:
        "Komut 2 (değer): saniyeler, kutuyu çıkardığın kaydırmada sabitlenir. Hemen ardından saat ve çıkış, oyunun geri kalanı boyunca kaybolur.",
    },
    quadrant: {
      eyebrow: "Komut 1 — renk",
      title: "Referans çeyrek bölge",
      intro:
        "Kartın rengini belirleyen dört çeyrek bölgenin nereden okunacağı.",
      cardLabel: "Kart",
      cardDesc:
        "Renk, ilk karta dokunduğun noktadan doğar. Kaydırma tamamlandığında ya da çift dokunuşta geçerli olur.",
      screenLabel: "Ekran",
      screenDesc:
        "Renk, ilk dokunuşun ekrandaki çeyrek bölgesinden doğar: bir kez basıldı mı, seçim yapılmıştır.",
      captionCard: "Kart — desteye nereden dokunduğun",
      captionScreen: "Ekran — ilk dokunuşun çeyrek bölgesi",
    },
    time: {
      eyebrow: "Komut 2 — değer",
      title: "Zamanlama",
      body: "Değeri belirleyen saniyeler her zaman hareketin başında — seçtiğin anda — kilitlenir ve yalnızca hareketi tamamlarsan geçerli olur. Tam an, başlangıç moduna bağlıdır: **deste** modunda ilk kartın kaydırmasının başlangıcıdır; **kutucuk** modunda kutuyu çekip çıkardığın kaydırmadır.",
    },
    clock: {
      eyebrow: "Enstrüman",
      title: "Saat",
      intro: "Değerin saniyelerini hangi saatin sağlayacağı.",
      appLabel: "Uygulama içi",
      appDesc: "Sol üstte gizli bir sayaç. Oyun tam ekrana geçmeyi dener.",
      phoneLabel: "Telefon",
      phoneDesc: "Değer, sistem saatinin gerçek saniyelerini takip eder.",
      phoneNote:
        "Cihazının saatinde saniyeleri etkinleştirmeyi unutma: onlar olmadan değeri okuyamazsın.",
    },
  },

  flipForceGame: {
    introEyebrow: "Oyun",
    introBody:
      "Kehanetini bir kâğıda yaz, telefonu yüzüstü bırak ve seçimi izleyiciye bırak. Kâğıt yalan söylemez.",
    start: "Başla",
  },

  flipForceSecret: {
    secretEyebrow: "Sır",
    intro:
      "Bir kehanet karalarsın, telefonu yüzüstü koyarsın, izleyici özgürce bir seçim yapar — ve kâğıtta tam da o vardır. Gerçekteyse sahnedeki kâğıt saf tiyatrodur: uygulama **önceden çizilmiş birden çok kehanet** (*out*'lar) saklar ve hangisini göstereceğini **telefonu hangi yönden kaldırdığına** göre seçer. Dünyanın en doğal hareketi, tek gizli komuttur.",
    methodEyebrow: "Komut",
    methodTitle: "İlk kenar",
    methodBody:
      "Telefon masada dururken sensörler kalibre olur ve bekler. Eğim eşiği aştığı anda yön **sonsuza dek sabitlenir**: hareketi istediğin gibi tamamlayabilir, döndürebilir, duraksayabilirsin — artık hiçbir şey değişmez. Flip sırasında başparmakla bir dokunuş (B setini etkinleştirirsen) out sayısını ikiye katlar: görünmez bir hareketle 4'ten 8'e.",
    edgeTop: "Üst kenar",
    edgeRight: "Sağ kenar",
    edgeBottom: "Alt kenar",
    edgeLeft: "Sol kenar",
    faceDown: "yüzüstü",
    edgeCaption:
      "Yalnızca masadan kalkan *ilk* kenar sayılır. Eksenleri test tezgâhında doğrula (ve gerekirse ters çevir).",
    routineEyebrow: "Rutin",
    executionTitle: "İcra",
    steps: [
      {
        t: "Kehaneti karala",
        d: "Oyunu aç ve konsantre bir ifadeyle bir şeyler çiz. Bu saf tiyatro: uygulama hepsini çöpe atar. Abartma — burada çizdiğin şey, ortaya çıkacak çizimin temposunu belirler.",
      },
      {
        t: "Maskelenmiş hareketle kapat",
        d: "Kâğıda iki parmakla çift dokun (alternatif: kaydediyormuş gibi sağ alt köşeye çift dokun). Çizim bir an donmuş kalır.",
      },
      {
        t: "Telefonu yüzüstü bırak",
        d: 'Onu çevirirken ekran tam siyaha kararır: kenarlardan ışık sızmaz. Telefonun "oturması" için bir saniye bekle — sensörler masada kendi kendine kalibre olur.',
      },
      {
        t: "Seçimi yaptır",
        d: "İzleyici, rutininin seçenekleri arasından özgürce seçer. Artık bilmen gereken tek şey var: telefonu hangi kenardan kaldıracağın.",
      },
      {
        t: "Doğru kenardan kaldır",
        d: "YALNIZCA masadan kalkan ilk kenar sayılır: eşik açısını aştığın anda seçim sabitlenir ve hareketin geri kalanı hiçbir şeyi değiştirmez. Kararlı ol, teatral değil.",
      },
      {
        t: "Kâğıdı göster",
        d: "Telefon çevrildiğinde çizim not defterinde belirir. Ne düğme ne menü: telefonu seyircinin eline bırakabilirsin. Baştan başlamak için: bir köşeye 3 saniye basılı tut.",
      },
    ],
    stageEyebrow: "Sahneden",
    tipsTitle: "Sunum ipuçları",
    tips: [
      "Dört out neredeyse her rutini karşılar (4 ESP sembolü, 4 kart rengi, masadaki 4 nesne). B setini etkinleştirmeden önce sunumu 4 seçenek etrafında kur.",
      'Varsayılan out\'u her zaman ata ve onu oynamak için bir cümle hazırla ("kehanetim tam da aklına gelen ilk şeyle ilgiliydi..."): belirsiz hareketlerin güvenlik ağıdır.',
      "Telefonu dümdüz yukarı kaldırmak, tanımı gereği belirsiz harekettir: varsayılan out'u İSTEDİĞİNDE bunu bilerek kullan.",
      'Açığa çıkan kehanet yanlışsa 2 saniyen var: telefonu salla, ekran siyaha geri döner ("bekle, daha değil"), telefonu bırak ve flip\'i yeniden yap. Yalnızca acil durumlar için.',
      "Sert masa > yumuşak örtü: yumuşak yüzeyde latch açısını birkaç derece yükselt ve daha çok prova yap.",
      "Mutlak ketumluk: test tezgâhı evde kullanılır, asla seyirci önünde değil.",
    ],
    checklistEyebrow: "Sahneye çıkmadan önce",
    checklistTitle: "Kontrol listesi",
    checklist: [
      '"Rahatsız Etmeyin" açık: "siyah" ekrana düşen tek bir bildirim, numaranın sonu demektir.',
      "Parlaklık yüksek ve sabit (açığa çıkarmanın ortasında otomatik kararma yok).",
      "Otomatik kilit: ekranı açık tutmayı uygulama halleder, ama tuşlara basan kılıflardan kaçın.",
      "O akşamın masasında en az 20 deneme flip'i: 20'de 19 ya da daha iyisi, yoksa yeniden kalibre et.",
      "Pil %20'nin üzerinde: güç tasarrufu sensörleri yavaşlatabilir.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Üst kenar",
      RIGHT: "Sağ kenar",
      BOTTOM: "Alt kenar",
      LEFT: "Sol kenar",
    },
    plusTouch: "+ dokunuş",
    defaultTrigger: "Varsayılan (belirsiz hareket)",
    outs: {
      eyebrow: "Kehanetler",
      title: "Out'ların",
      intro:
        "Her kehaneti kendi elinle çiz: açığa çıkarma anında seyirci, karalama sırasında gördüğü çizgiyi tanımalı. Fazla kusursuz bir çizim etkiyi öldürür.",
      namePlaceholder: "Out adı (örn. Kupa)",
      nameLabel: "Out adı",
      clear: "Temizle",
      save: "Out'u kaydet",
      empty: "Kayıtlı out yok: ilk kehanetini yukarıya çiz.",
      replay: "Tekrar oynat",
      delete: "Sil",
    },
    mapping: {
      eyebrow: "Harita",
      title: "Yön → out",
      intro:
        "Masadan kaldırdığın ilk kenar kehaneti belirler. Farklı rutinler farklı out'lar kullanabilir: **Varsayılan**, belirsiz hareketlerin güvenlik ağıdır — onu her zaman ata.",
      routineSelectLabel: "Aktif rutin",
      newRoutine: "Yeni",
      deleteRoutine: "Sil",
      routineNameLabel: "Rutin adı",
      routineDefaultName: "Rutin {n}",
      setBTitle: "Dokunuşla B seti",
      setBDesc:
        "Flip sırasında ekranda bir parmak, 4 out daha seçer: 4 kehanetten 8'e çıkarsın. Hareket görünmezdir.",
      animateTitle: "Açığa çıkarmayı canlandır",
      animateDesc:
        "Çizim, sanki şu anda yazıyormuşsun gibi çizgi çizgi yeniden oluşur. Kapalıyken (varsayılan) out, doğrudan tamamlanmış hâlde belirir.",
    },
    calibration: {
      eyebrow: "İnce ayar",
      title: "Kalibrasyon",
      intro:
        "Her telefon ve her masa farklıdır. Eşikleri ayarla, ardından aşağıdaki test tezgâhında doğrula: sahneye çıkmadan önce 20 denemede en az 19 doğru algılamayı hedefle.",
      latch: "Latch açısı",
      faceDownStability: "Yüzüstü kararlılık",
      invertX: "Sağ/sol eksenini ters çevir",
      invertY: "Üst/alt eksenini ters çevir",
      ambiguousLabel: "Belirsiz hareket",
      ambiguousDesc:
        '"Bekle", hareketin netleşmesi için 50 ms tanır; "Varsayılan" doğrudan yedek out\'a gider.',
      wait: "Bekle",
      defaultOption: "Varsayılan",
    },
    bench: {
      eyebrow: "Deneme",
      title: "Test tezgâhı",
      intro:
        "Hareketi kendi masanda, dört yönden de en az yirmi kez prova et. Telefonu yüzüstü bırak, bir saniye bekle, kaldır: motorun neyi algıladığını burada gerçek zamanlı görürsün.",
      start: "Test tezgâhını başlat",
      stop: "Durdur",
      denied:
        "Sensör erişimi reddedildi. iOS'ta: Ayarlar → Safari → Hareket ve Yön, sonra bir dokunuşla yeniden dene.",
      unsupported:
        "Bu cihaz hareket sensörlerini açığa çıkarmıyor: telefonundan dene.",
      silentNoHttps:
        "Sensörlerden veri yok: sayfa HTTPS üzerinde DEĞİL ve tarayıcı onları engelliyor. Geliştirmede `next dev --experimental-https` (ya da localhost) kullan; üretimde https bir alan adı gerekir.",
      silentNoSensors:
        "Sensörlerden veri yok: bu cihaz onları açığa çıkarmıyor (ya da tarayıcı engelliyor). Telefonundan, https bir sayfadan dene.",
      running: "Test sürüyor",
      state: "durum",
      tilt: "eğim",
      still: "sabit",
      touch: "dokunuş",
      latch: "latch",
      ambiguous: "BELİRSİZ",
      yes: "evet",
      no: "hayır",
      detections: "Algılamalar ({count}):",
      noFlips: "Henüz tamamlanan flip yok.",
      ambiguousToDefault: "Belirsiz → varsayılan",
      noOutMapped: "eşlenmiş out yok",
      lastRunDeniedNote:
        "Not: oyunun son açılışında sensör erişimi reddedilmiş görünüyordu. Sahnede oyun asla başarısız olmaz: sensörler olmadan, siyah ekrana iki parmakla çift dokunarak varsayılan out'u zorlayabilirsin.",
    },
  },
};

export default dict;
