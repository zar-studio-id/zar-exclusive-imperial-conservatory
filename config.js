/**
 * ZAR STUDIO — Konfigurasi Tema Paket Exclusive (v5)
 * Tema: Imperial Palace Conservatory (9-Layer 2.5D Motion Engine ala zar-exclusive-01)
 * Repo: zar-exclusive-imperial-conservatory
 */
window.INVITATION_CONFIG = {
  brand: "ZAR STUDIO",
  themeName: "Imperial Palace Conservatory",
  packageTier: "Exclusive",
  clientId: "DEMO-EXC-IC",
  noPhotoMode: false,

  // Kosongkan keduanya agar auto-detect file .mp3 di assets/ repo GitHub Pages
  audioUrl: "",
  audioRepo: "",

  // RSVP Live Google Apps Script (3 opsi kehadiran, dipisah Tema + Klien)
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbz-vRib6-cqWgEWKE8Yvfmn7QEUSpSkvpJMlz8kthMFfcUM7hfAkYCxQtaSwpuqv9Jm/exec",

  couple: {
    monogram: "A&H",
    nickname: "Aurelia & Hakim",
    headline: "THE ROYAL WEDDING OF",
    displayDate: "17 . 07 . 2027",
    fullDate: "Sabtu, 17 Juli 2027",
    eventDateIso: "2027-07-17T08:00:00+07:00",
    coverPhotos: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85"
    ],
    saveDatePhoto: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85",
    closingPhoto: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=85",
    bride: {
      nick: "Aurelia",
      fullName: "dr. Aurelia Nadia Kusuma",
      parents: "Putri pertama dari Bapak H. Hendra Kusuma & Ibu Hj. Ratna Permata",
      instagram: "@aurelia.nk",
      photo: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
    },
    groom: {
      nick: "Hakim",
      fullName: "Muhammad Hakim Al-Farizi, S.T., M.Sc.",
      parents: "Putra kedua dari Bapak Drs. H. Zainal Arifin & Ibu Hj. Maryam Hidayah",
      instagram: "@hakim.alfarizi",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85"
    }
  },

  // Ayat suci resmi TafsirWeb / Kemenag (kosongkan arabic: "" untuk klien non-Islami)
  verse: {
    arabic: "وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    translation: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.",
    source: "QS. Ar-Rum (30) : 21"
  },

  events: [
    {
      title: "Akad Nikah",
      day: "Sabtu",
      dateNum: "17",
      monthYear: "Juli 2027",
      time: "08.00 – 10.00 WIB",
      venue: "The Emerald Glass Conservatory",
      address: "Jl. Jenderal Sudirman No. 188, Bandar Lampung",
      mapUrl: "https://maps.google.com/?q=Bandar+Lampung"
    },
    {
      title: "Resepsi Agung",
      day: "Sabtu",
      dateNum: "17",
      monthYear: "Juli 2027",
      time: "11.00 – 15.00 WIB",
      venue: "Grand Imperial Ballroom",
      address: "Jl. Jenderal Sudirman No. 188, Bandar Lampung",
      mapUrl: "https://maps.google.com/?q=Bandar+Lampung"
    }
  ],

  liveStream: {
    enabled: true,
    date: "Sabtu, 17 Juli 2027",
    time: "Mulai Pukul 08.00 WIB",
    platform: "YouTube Live & Instagram Live",
    label: "Tonton Live Streaming",
    url: "https://www.youtube.com/"
  },

  dresscode: {
    enabled: true,
    title: "Royal Attire & Palette",
    description: "Kehadiran Anda akan semakin selaras dengan balutan busana bernuansa klasik berikut.",
    note: "Mohon berkenan menghindari busana berwarna putih polos.",
    swatches: [
      { name: "Emerald", hex: "#13392E" },
      { name: "Champagne", hex: "#D6B779" },
      { name: "Ivory", hex: "#F4EDE1" },
      { name: "Noir", hex: "#141D1A" }
    ]
  },

  story: [
    { year: "2023", stage: "Pertemuan Pertama", text: "Pertemuan sederhana di sebuah simposium di Jakarta membuka percakapan yang tak terduga tentang cita-cita dan keluarga." },
    { year: "2025", stage: "Langkah Seirama", text: "Dari jarak yang sempat membentang hingga keyakinan yang tumbuh tenang, kami belajar bahwa ketenangan lahir dari saling menjaga." },
    { year: "2026", stage: "Khithbah & Restu", text: "Kedua keluarga bertemu dalam suasana hangat, menyatukan doa dan niat baik menuju gerbang rumah tangga yang sakinah." },
    { year: "2027", stage: "Hari Bahagia", text: "Dengan memohon ridho Allah SWT, kami mengikat janji suci di hadapan keluarga dan sahabat tercinta." }
  ],

  // Video landscape border 16:9 di paling atas halaman galeri
  videoLandscapeUrl: "",
  videoPoster: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  videoCaption: "Pre-Wedding Film · The Emerald Conservatory",

  gallery: [
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85", caption: "Sinar Pagi di Conservatory", frame: "wide" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85", caption: "Janji yang Ditenangkan", frame: "dome" },
    { src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85", caption: "Tawa Kecil Berdua", frame: "oval" },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85", caption: "Melangkah Bersama", frame: "rect" },
    { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85", caption: "Harmoni Emerald & Emas", frame: "rect" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85", caption: "Selamanya dalam Doa", frame: "wide" }
  ],

  album: [
    { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=85", caption: "Chapter I — The Vow" },
    { src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85", caption: "Chapter II — Golden Hour" },
    { src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85", caption: "Chapter III — Serenity" },
    { src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=85", caption: "Chapter IV — Celebration" }
  ],

  // Tanda kasih (tanpa nomor WA/telepon klien)
  gifts: [
    { bank: "Bank Central Asia (BCA)", accountNumber: "7890 1234 5678", accountName: "Aurelia Nadia Kusuma" },
    { bank: "Bank Mandiri", accountNumber: "1140 0987 6543 2", accountName: "Muhammad Hakim Al-Farizi" }
  ],
  shippingGift: {
    recipient: "Aurelia & Hakim",
    address: "Perumahan Emerald Hills Blok C-12, Teluk Betung Utara, Bandar Lampung 35211"
  }
};
