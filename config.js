/**
 * ZAR STUDIO — Konfigurasi Tema Paket Exclusive
 * Tema: Imperial Palace Conservatory (3D & Motion + Luxury)
 * Repo: zar-exclusive-imperial-conservatory
 */
window.INVITATION_CONFIG = {
  // ===== IDENTITAS KLIEN & TEMA =====
  brand: "ZAR STUDIO",
  themeName: "Imperial Palace Conservatory",
  packageTier: "Exclusive",
  clientId: "DEMO-EXC-IC",
  noPhotoMode: false, // Ubah ke true untuk versi Tanpa Foto

  // ===== AUDIO (OTOMATIS DETEKSI FILE .MP3 DI assets/) =====
  // Kosongkan keduanya agar script otomatis memindai file .mp3 di repo GitHub Pages ini
  audioUrl: "",
  audioRepo: "",

  // ===== RSVP LIVE GOOGLE APPS SCRIPT =====
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbz-vRib6-cqWgEWKE8Yvfmn7QEUSpSkvpJMlz8kthMFfcUM7hfAkYCxQtaSwpuqv9Jm/exec",

  // ===== MEMPELAI =====
  couple: {
    nickname: "Aurelia & Hakim",
    headline: "The Royal Wedding",
    subheadline: "Dengan penuh rasa syukur dan kebahagiaan, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri momen suci pernikahan kami.",
    eventDateIso: "2027-07-17T08:00:00+07:00",
    displayDate: "Sabtu, 17 Juli 2027",
    bride: {
      shortName: "Aurelia",
      fullName: "dr. Aurelia Nadia Kusuma",
      parents: "Putri pertama dari Bapak H. Hendra Kusuma & Ibu Hj. Ratna Permata",
      instagram: "@aurelia.nk",
      photo: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
    },
    groom: {
      shortName: "Hakim",
      fullName: "Muhammad Hakim Al-Farizi, S.T., M.Sc.",
      parents: "Putra kedua dari Bapak Drs. H. Zainal Arifin & Ibu Hj. Maryam Hidayah",
      instagram: "@hakim.alfarizi",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85"
    }
  },

  // ===== AYAT SUCI (VERIFIKASI RESMI TAFSIRWEB / KEMENAG) =====
  // Kosongkan arabic: "" bila klien non-Islami agar blok Arab tersembunyi rapi
  verse: {
    arabic: "وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    translation: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.",
    source: "QS. Ar-Rum (30) : 21"
  },

  // ===== FOTO COUNTDOWN (2 FOTO CROSSFADE) =====
  countdownPhotos: [
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85"
  ],

  // ===== RANGKAIAN ACARA =====
  events: [
    {
      label: "Akad Nikah",
      date: "Sabtu, 17 Juli 2027",
      time: "08.00 – 10.00 WIB",
      venue: "The Emerald Glass Conservatory",
      address: "Jl. Jenderal Sudirman No. 188, Bandar Lampung",
      mapUrl: "https://maps.google.com/?q=Bandar+Lampung"
    },
    {
      label: "Resepsi Agung",
      date: "Sabtu, 17 Juli 2027",
      time: "11.00 – 15.00 WIB",
      venue: "Grand Imperial Ballroom",
      address: "Jl. Jenderal Sudirman No. 188, Bandar Lampung",
      mapUrl: "https://maps.google.com/?q=Bandar+Lampung"
    }
  ],

  // ===== LIVE STREAMING (TERMASUK DI PAKET EXCLUSIVE) =====
  liveStream: {
    enabled: true,
    platform: "YouTube Live & Instagram Live",
    schedule: "Sabtu, 17 Juli 2027 · Mulai 08.00 WIB",
    note: "Bagi keluarga dan sahabat yang berhalangan hadir langsung, silakan bergabung melalui siaran langsung kami.",
    url: "https://www.youtube.com/"
  },

  // ===== DRESSCODE (OPSIONAL — UBAH enabled: false JIKA TIDAK PERLU) =====
  dresscode: {
    enabled: true,
    title: "Royal Attire & Palette",
    description: "Kehadiran Anda akan semakin selaras dengan balutan busana bernuansa klasik berikut.",
    note: "Mohon berkenan menghindari busana berwarna putih polos.",
    swatches: [
      { name: "Emerald", hex: "#0B3D2E" },
      { name: "Champagne", hex: "#D6B779" },
      { name: "Ivory", hex: "#F4EDE1" },
      { name: "Noir", hex: "#141D1A" }
    ]
  },

  // ===== KISAH CINTA =====
  story: [
    {
      year: "2023",
      title: "Pertemuan Pertama",
      text: "Pertemuan sederhana di sebuah simposium di Jakarta membuka percakapan yang tak terduga tentang cita-cita, keluarga, dan nilai hidup."
    },
    {
      year: "2025",
      title: "Langkah Seirama",
      text: "Dari jarak yang sempat membentang hingga keyakinan yang tumbuh tenang, kami belajar bahwa ketenangan lahir dari saling menjaga."
    },
    {
      year: "2026",
      title: "Khithbah & Restu",
      text: "Kedua keluarga bertemu dalam suasana hangat, menyatukan doa dan niat baik menuju gerbang rumah tangga yang sakinah."
    },
    {
      year: "2027",
      title: "Hari Bahagia",
      text: "Dengan memohon ridho Allah SWT, kami mengikat janji suci di hadapan keluarga dan sahabat tercinta."
    }
  ],

  // ===== GALERI: VIDEO LANDSCAPE ATAS + KOLASE ASIMETRIS + ALBUM MINIMALIS =====
  // Kosongkan videoLandscapeUrl jika belum ada link YouTube embed atau file .mp4
  videoLandscapeUrl: "",
  videoPoster: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  videoCaption: "Pre-Wedding Film · The Emerald Conservatory",

  gallery: [
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85", caption: "Sinar Pagi di Conservatory" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85", caption: "Janji yang Ditenangkan" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85", caption: "Tawa Kecil Berdua" },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85", caption: "Melangkah Bersama" },
    { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85", caption: "Harmoni Emerald & Emas" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85", caption: "Selamanya dalam Doa" }
  ],

  // Koleksi Album Minimalis (dipisahkan dari kolase agar unik)
  album: [
    { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=85", title: "Chapter I — The Vow", subtitle: "Cincin & Janji Suci" },
    { src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85", title: "Chapter II — Golden Hour", subtitle: "Cahaya Sore di Taman" },
    { src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85", title: "Chapter III — Serenity", subtitle: "Menuju Rumah Baru" },
    { src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=85", title: "Chapter IV — Celebration", subtitle: "Malam Penuh Syukur" }
  ],

  // ===== TANDA KASIH (TANPA NOMOR WA / TELEPON KLIEN) =====
  gifts: [
    { bank: "Bank Central Asia (BCA)", number: "7890 1234 5678", holder: "Aurelia Nadia Kusuma" },
    { bank: "Bank Mandiri", number: "1140 0987 6543 2", holder: "Muhammad Hakim Al-Farizi" }
  ],
  physicalGift: {
    recipient: "Aurelia & Hakim",
    address: "Perumahan Emerald Hills Blok C-12, Teluk Betung Utara, Bandar Lampung 35211"
  }
};
