import type { Dictionary } from "./it-IT";

// Bahasa Indonesia (id-ID).

const dict: Dictionary = {
  common: {
    appName: "Trik Sulap",
    close: "Tutup",
    back: "Kembali",
    backToCollection: "Kembali ke koleksi",
    keepSecret: "Simpan untuk dirimu sendiri.",
    defaultBadge: "default",
    comingSoon: "Segera hadir",
    playGame: "Mainkan {title}",
  },

  language: {
    label: "Bahasa",
    auto: "Otomatis (perangkat)",
    menuLabel: "Pilih bahasa",
  },

  home: {
    availableOne: "{count} permainan tersedia",
    availableOther: "{count} permainan tersedia",
    moreComing: "lainnya segera menyusul",
    secretsMenuLabel: "Rahasia sang pesulap",
    secretsMenuTitle: "Berkas sang pesulap",
    secretsMenuItemHint: "Cara kerjanya dan cara membawakannya",
  },

  offline: {
    title: "Tidak ada koneksi",
    body: "Tirai turun sejenak. Kembalilah online dan sulapnya berlanjut tepat dari tempat kamu meninggalkannya.",
  },

  games: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Prediksi",
      subtitle: "Kertas tak pernah berbohong",
    },
    "il-pensiero": { title: "Pikiran", subtitle: "" },
    "il-filo-invisibile": { title: "Benang Tak Kasatmata", subtitle: "" },
  },

  secrets: {
    acaan: { title: "ACAAN", subtitle: "Any Card At Any Number" },
    "la-predizione": {
      title: "Prediksi",
      subtitle: "Flip Force — prediksi pilihan ganda",
    },
  },

  acaanGame: {
    extractBox: "Tarik keluar kotak kartunya untuk memulai.",
    phoneClock: {
      title: "Jam ponsel",
      body: "Nilainya mengikuti detik yang sebenarnya. Aktifkan detik di jam perangkatmu supaya bisa terbaca sekilas pandang.",
      close: "Tutup pengingat",
    },
  },

  acaanSecret: {
    secretEyebrow: "Rahasianya",
    intro:
      "**Any Card At Any Number.** Bagi penonton ini keajaiban: dia memikirkan sebuah kartu dan, dari semuanya, justru kartu itulah yang terbalik. Kenyataannya kamu mengendalikan dua hal tanpa terlihat: **lambang** dan **nilai**.",
    suitEyebrow: "Perintah 1 — lambang",
    suitTitle: "Kuadran",
    suitBody:
      "Ruangnya, secara imajiner, terbagi menjadi empat kuadran. Posisi perintah *pertama* menentukan lambang kartu. Apakah posisi itu dibaca di kartu atau di layar, kamu pilih di bawah, pada **Mode integrasi**.",
    suits: {
      hearts: "Hati",
      diamonds: "Wajik",
      clubs: "Keriting",
      spades: "Sekop",
    },
    quadrantPos: {
      topLeft: "Atas · kiri",
      topRight: "Atas · kanan",
      bottomLeft: "Bawah · kiri",
      bottomRight: "Bawah · kanan",
    },
    valueEyebrow: "Perintah 2 — nilai",
    valueTitle: "Detik pada jam",
    valueBody:
      "Detiknya adalah penghitung yang mulai dari 0 (atau jam asli ponsel, kalau kamu mengaturnya begitu). Nilai kartu mengikuti pemetaan siklis dalam blok-blok 20.",
    tableSeconds: "Detik",
    tableCard: "Kartu",
    valueRows: {
      zero: "Kartu kosong (titik nol siklus)",
      aceToKing: "As … Raja (A, 2 … 10, J, Q, K)",
      joker: "Joker",
      cycleRepeats: "As … Raja (siklusnya berulang)",
      aceToKingShort: "As … Raja",
    },
    ruleOfThumb:
      "Aturan praktis: `nilai = detik mod 20`. `0` → kartu kosong, `1–13` → nilai kartu, `14–19` → Joker. Deknya berisi 52 kartu, 2 joker, dan 1 kartu kosong (total 55).",
    routineEyebrow: "Rutinnya",
    executionTitle: "Eksekusinya",
    steps: [
      {
        t: "Buka permainannya",
        d: "Penghitung detik mulai dari 0 dan terus berjalan. Jam di kiri atas tampak seperti detail yang tak berarti: itulah instrumenmu.",
      },
      {
        t: "Tentukan kartunya",
        d: "Putuskan kartu mana yang akan muncul — atau giring penonton ke kartu yang bisa kamu muat dengan leluasa.",
      },
      {
        t: "Muat nilainya",
        d: "Tunggu detik yang tepat. Untuk nilai 1–13 baca detiknya apa adanya; di blok-blok berikutnya kurangi 20 atau 40 dalam hati. Untuk Joker pilih detik di rentang 14–20, 34–40, atau 54–00.",
      },
      {
        t: "Muat lambangnya",
        d: "Berikan perintah lambang di kuadran yang tepat — di kartu atau di layar, sesuai pengaturanmu. Hanya yang pertama yang dihitung: sentuhan berikutnya tidak mengubah apa pun.",
      },
      {
        t: "Ungkap",
        d: "Ketuk ganda sebuah kartu — yang di puncak dek atau yang sudah dibagikan: kartu itu terbalik dan menunjukkan persis kartu yang kamu muat.",
      },
    ],
    stageEyebrow: "Dari panggung",
    tipsTitle: "Tips pementasan",
    tips: [
      "Jam adalah jangkarmu: lirik sekilas saja, jangan pernah menatapnya.",
      "Ulur waktu dengan obrolan (patter): sambil bicara, kamu menunggu detiknya tiba di titik yang tepat.",
      "Perintah lambang harus terasa alami: yang dihitung adalah posisi sentuhan pertama, bukan gerakannya.",
      "Supaya penonton “memilih” kartunya, arahkan dia dengan pertanyaan dan giring ke nilai yang mudah dimuat.",
      "Kamu boleh membalik kartu teratas atau membagikan berapa pun kartu: yang pertama kamu balik itulah kartu yang termuat.",
      "Kerahasiaan mutlak: jangan berlatih di depan penonton. Sulap hidup dalam kerahasiaan.",
    ],
  },

  acaanSettings: {
    eyebrow: "Penataan panggungmu",
    title: "Mode integrasi",
    intro:
      "Pilih cara memberikan kedua perintah — lambang dan nilai — dan jam mana yang dipakai. Pengaturan tersimpan dan berlaku untuk permainan-permainan berikutnya.",
    start: {
      eyebrow: "Pembukaan",
      title: "Mode awal",
      intro:
        "Cara permainan dimulai. Memvariasikan pembukaan mengalihkan perhatian penonton menjauh dari jam.",
      deckLabel: "Dek",
      deckDesc: "Mulai langsung dari dek di atas laken (perilaku klasik).",
      deckNote:
        "Perintah 2 (nilai): detiknya terkunci di awal usapan kartu pertama — seperti biasa.",
      boxLabel: "Kotak kartu",
      boxDesc:
        "Dek mulai di dalam kotak yang terbuka; penonton menariknya keluar dengan usapan ke bawah.",
      boxNote:
        "Perintah 2 (nilai): detiknya terkunci pada usapan saat kamu menarik keluar kotaknya. Segera setelah itu, jam dan tombol keluar menghilang sampai permainan selesai.",
    },
    quadrant: {
      eyebrow: "Perintah 1 — lambang",
      title: "Kuadran acuan",
      intro: "Di mana keempat kuadran penentu lambang kartu dibaca.",
      cardLabel: "Kartu",
      cardDesc:
        "Lambang berasal dari titik tempat kamu menyentuh kartu pertama. Berlaku begitu usapan selesai, atau pada ketukan ganda.",
      screenLabel: "Layar",
      screenDesc:
        "Lambang berasal dari kuadran layar pada sentuhan pertama: begitu ditekan, pilihan sudah ditetapkan.",
      captionCard: "Kartu — titik sentuhmu di dek",
      captionScreen: "Layar — kuadran sentuhan pertama",
    },
    time: {
      eyebrow: "Perintah 2 — nilai",
      title: "Waktu",
      body: "Detik penentu nilai selalu terkunci di awal gerakan — saat yang kamu pilih — dan hanya berlaku kalau gerakannya kamu selesaikan. Momen persisnya tergantung mode awal: pada **dek**, itu awal usapan kartu pertama; pada **kotak kartu**, itu usapan saat menarik keluar kotaknya.",
    },
    clock: {
      eyebrow: "Instrumennya",
      title: "Jam",
      intro: "Jam mana yang menyediakan detik untuk nilai.",
      appLabel: "Dalam aplikasi",
      appDesc:
        "Penghitung tersembunyi di kiri atas. Permainan mencoba masuk ke layar penuh.",
      phoneLabel: "Ponsel",
      phoneDesc: "Nilainya mengikuti detik asli jam sistem.",
      phoneNote:
        "Ingat aktifkan detik di jam perangkatmu: tanpanya, nilainya tak bisa kamu baca.",
    },
  },

  flipForceGame: {
    introEyebrow: "Permainannya",
    introBody:
      "Tulis prediksimu di selembar kertas, letakkan ponsel menghadap ke bawah, dan biarkan penonton memilih. Kertas tak pernah berbohong.",
    start: "Mulai",
  },

  flipForceSecret: {
    secretEyebrow: "Rahasianya",
    intro:
      "Kamu mencoret-coret sebuah prediksi, meletakkan ponsel menghadap ke bawah, penonton memilih dengan bebas — dan di kertas tergambar persis pilihannya. Kenyataannya, kertas di atas panggung itu murni teater: aplikasi menyimpan **beberapa prediksi yang sudah digambar sebelumnya** (disebut *out*) dan memilih mana yang ditampilkan berdasarkan **arah kamu mengangkat ponsel**. Gerakan paling alami di dunia adalah satu-satunya perintah rahasia.",
    methodEyebrow: "Perintahnya",
    methodTitle: "Sisi pertama",
    methodBody:
      "Selagi ponsel beristirahat di atas meja, sensor mengalibrasi diri dan menunggu. Begitu kemiringan melewati ambang, arahnya **terkunci selamanya**: kamu bebas menyelesaikan gerakan sesukamu, memutarnya, ragu-ragu — tidak ada lagi yang berubah. Satu sentuhan ibu jari selama flip (kalau set B aktif) menggandakan jumlah out: dari 4 menjadi 8, dengan gerakan yang tak terlihat.",
    edgeTop: "Sisi atas",
    edgeRight: "Sisi kanan",
    edgeBottom: "Sisi bawah",
    edgeLeft: "Sisi kiri",
    faceDown: "menghadap ke bawah",
    edgeCaption:
      "Hanya sisi *pertama* yang terangkat dari meja yang dihitung. Periksa (dan bila perlu balik) sumbu-sumbunya di bangku uji.",
    routineEyebrow: "Rutinnya",
    executionTitle: "Eksekusinya",
    steps: [
      {
        t: "Coret-coret prediksinya",
        d: "Buka permainannya dan gambarlah sesuatu dengan raut penuh konsentrasi. Ini murni teater: aplikasi membuang semuanya. Jangan berlebihan — apa yang kamu gambar di sini menentukan ritme gambar yang akan muncul.",
      },
      {
        t: "Tutup dengan gerakan terselubung",
        d: "Ketuk ganda dengan dua jari pada kertas (alternatifnya: ketuk ganda di sudut kanan bawah, seolah sedang menyimpan). Gambarnya membeku sesaat.",
      },
      {
        t: "Letakkan ponsel menghadap ke bawah",
        d: 'Saat kamu membaliknya, layar memudar menjadi hitam pekat: tak ada cahaya bocor dari sisi-sisinya. Beri waktu sedetik agar ponsel "menetap" — sensornya mengalibrasi diri di atas meja.',
      },
      {
        t: "Biarkan pilihan dibuat",
        d: "Penonton memilih dengan bebas di antara opsi-opsi rutinmu. Kini kamu hanya perlu tahu satu hal: dari sisi mana kamu akan mengangkat ponsel.",
      },
      {
        t: "Angkat dari sisi yang tepat",
        d: "HANYA sisi pertama yang terangkat dari meja yang dihitung: begitu kamu melewati sudut ambang, pilihan terkunci dan sisa gerakan tak mengubah apa pun. Bersikaplah mantap, bukan teatrikal.",
      },
      {
        t: "Perlihatkan kertasnya",
        d: "Begitu ponsel dibalik, gambarnya muncul di buku catatan. Tanpa tombol, tanpa menu: kamu boleh menyerahkan ponsel ke tangan penonton. Untuk mengulang: tekan dan tahan salah satu sudut selama 3 detik.",
      },
    ],
    stageEyebrow: "Dari panggung",
    tipsTitle: "Tips pementasan",
    tips: [
      "Empat out mencakup hampir semua rutin (4 simbol ESP, 4 lambang kartu, 4 benda di atas meja). Bangun penyajianmu di sekitar 4 pilihan sebelum mengaktifkan set B.",
      'Selalu tetapkan out Default dan siapkan kalimat untuk memainkannya ("prediksiku justru tentang hal pertama yang kamu pikirkan..."): itulah jaring pengaman untuk gerakan yang ambigu.',
      "Mengangkat ponsel lurus ke atas adalah gerakan ambigu menurut definisi: gunakan itu dengan sengaja saat kamu MEMANG menginginkan out default.",
      'Kalau pengungkapannya salah, kamu punya 2 detik: goyangkan ponsel, layar kembali hitam ("tunggu, belum saatnya"), letakkan lagi dan ulangi flip-nya. Hanya untuk keadaan darurat.',
      "Meja keras > taplak lembut: di permukaan lembut, naikkan sudut latch beberapa derajat dan berlatihlah lebih banyak.",
      "Kerahasiaan mutlak: bangku uji dipakai di rumah, jangan pernah di depan penonton.",
    ],
    checklistEyebrow: "Sebelum naik panggung",
    checklistTitle: "Daftar periksa",
    checklist: [
      'Mode Jangan Ganggu aktif: satu notifikasi di layar "hitam" adalah akhir dari trik ini.',
      "Kecerahan tinggi dan terkunci (jangan sampai meredup otomatis di tengah pengungkapan).",
      "Kunci otomatis: aplikasi yang menjaga layar tetap menyala, tapi hindari casing yang menekan tombol.",
      "Minimal 20 flip latihan di meja tempat pertunjukan: 19 dari 20 atau lebih baik; kalau tidak, kalibrasi ulang.",
      "Baterai di atas 20%: mode hemat daya bisa memperlambat sensor.",
    ],
  },

  flipForceStudio: {
    dirs: {
      TOP: "Sisi atas",
      RIGHT: "Sisi kanan",
      BOTTOM: "Sisi bawah",
      LEFT: "Sisi kiri",
    },
    plusTouch: "+ sentuhan",
    defaultTrigger: "Default (gerakan ambigu)",
    outs: {
      eyebrow: "Prediksi-prediksinya",
      title: "Out milikmu",
      intro:
        "Gambarlah setiap prediksi dengan tanganmu sendiri: saat pengungkapan, penonton harus mengenali goresan yang sama seperti yang mereka lihat waktu kamu mencoret-coret. Gambar yang terlalu sempurna justru membunuh efeknya.",
      namePlaceholder: "Nama out (mis. Hati)",
      nameLabel: "Nama out",
      clear: "Bersihkan",
      save: "Simpan out",
      empty: "Belum ada out yang terekam: gambar prediksi pertamamu di atas.",
      replay: "Putar ulang",
      delete: "Hapus",
    },
    mapping: {
      eyebrow: "Petanya",
      title: "Arah → out",
      intro:
        "Sisi pertama yang kamu angkat dari meja menentukan prediksinya. Rutin yang berbeda boleh memakai out yang berbeda: **Default** adalah jaring pengaman untuk gerakan ambigu — selalu tetapkan itu.",
      routineSelectLabel: "Rutin aktif",
      newRoutine: "Baru",
      deleteRoutine: "Hapus",
      routineNameLabel: "Nama rutin",
      routineDefaultName: "Rutin {n}",
      setBTitle: "Set B dengan sentuhan",
      setBDesc:
        "Satu jari di layar selama flip memilih 4 out tambahan: dari 4 menjadi 8 prediksi. Gerakannya tak terlihat.",
      animateTitle: "Animasikan pengungkapan",
      animateDesc:
        "Gambar tersusun kembali goresan demi goresan, seolah kamu sedang menulisnya saat itu juga. Jika nonaktif (default), out langsung muncul dalam bentuk utuh.",
    },
    calibration: {
      eyebrow: "Penyetelan",
      title: "Kalibrasi",
      intro:
        "Setiap ponsel dan setiap meja berbeda. Atur ambang-ambangnya, lalu periksa di bangku uji di bawah: targetkan minimal 19 deteksi benar dari 20 sebelum naik panggung.",
      latch: "Sudut latch",
      faceDownStability: "Kestabilan menghadap ke bawah",
      invertX: "Balik sumbu kiri/kanan",
      invertY: "Balik sumbu atas/bawah",
      ambiguousLabel: "Gerakan ambigu",
      ambiguousDesc:
        '"Tunggu" memberi gerakan waktu 50 ms untuk menegaskan diri; "Default" langsung memakai out cadangan.',
      wait: "Tunggu",
      defaultOption: "Default",
    },
    bench: {
      eyebrow: "Uji coba",
      title: "Bangku uji",
      intro:
        "Latih gerakannya di mejamu sendiri, dari keempat arah, minimal dua puluh kali. Letakkan ponsel menghadap ke bawah, tunggu sedetik, angkat: di sini kamu melihat apa yang dideteksi mesin, secara real time.",
      start: "Mulai bangku uji",
      stop: "Berhenti",
      denied:
        "Akses sensor ditolak. Di iOS: Pengaturan → Safari → Gerakan & Orientasi, lalu coba lagi lewat ketukan.",
      unsupported:
        "Perangkat ini tidak menyediakan sensor gerak: coba dari ponselmu.",
      silentNoHttps:
        "Tidak ada data sensor: halaman ini TIDAK memakai HTTPS dan browser memblokirnya. Saat pengembangan gunakan `next dev --experimental-https` (atau localhost); di produksi dibutuhkan domain https.",
      silentNoSensors:
        "Tidak ada data sensor: perangkat ini tidak menyediakannya (atau browser memblokirnya). Coba dari ponselmu, lewat halaman https.",
      running: "Pengujian berjalan",
      state: "status",
      tilt: "kemiringan",
      still: "diam",
      touch: "sentuhan",
      latch: "latch",
      ambiguous: "AMBIGU",
      yes: "ya",
      no: "tidak",
      detections: "Deteksi ({count}):",
      noFlips: "Belum ada flip yang selesai.",
      ambiguousToDefault: "Ambigu → default",
      noOutMapped: "tidak ada out yang dipetakan",
      lastRunDeniedNote:
        "Catatan: saat permainan terakhir dijalankan, akses sensor ditolak. Di atas panggung permainan ini tak pernah gagal: tanpa sensor kamu bisa memaksa out default dengan ketukan ganda dua jari di layar hitam.",
    },
  },
};

export default dict;
