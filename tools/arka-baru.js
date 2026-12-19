// Daftar potongan untuk video Arka yang baru (karakter_baru/arka_baru/video/), dipakai oleh: node tools/build-arka-video.js --baru
// stand = gambar untuk mengukur tinggi badan; up = pembesar bila pada gambar itu kakinya menekuk; x = gambar untuk titik tengah badan
const R = (a, b, step = 1) => { const r = []; for (let i = a; i <= b; i += step) r.push(i); return r; };
const bounce = (list) => [...list, ...list.slice(1, -1).reverse()];

const VIDEOS = {
  cakar: { id: 'Cakar Listrik', stand: 0 },
  hijau: { id: 'Tendangan 2', stand: 188, up: 1.03, x: 30 },
  gelap: { id: 'Combo Pukulan dan Tendangan.mp4', stand: 0, up: 1.1, dark: true },
  tendangan: { id: 'Combo Tendangan', stand: 0, up: 1.05 },
  tendangan_gelap: { id: 'Combo Tendangan', stand: 0, up: 1.05, dark: true },
  dorong: { id: 'Gaya Mengeluarkan', stand: 0 },
  dorong_gelap: { id: 'Mengeluarkan Listrik.mp4', stand: 0, up: 1.1, dark: true },
  area: { id: 'listrik dan Area', stand: 190 },
  kena: { id: 'Terkena', stand: 48, x: 14 },
  menang: { id: 'Kemenangan', stand: 40 }
};

const ANIMS = [
  { name: 'b_siaga', slot: 'Diam', title: 'Siaga baru', src: 'kena', frames: bounce(R(0, 14)), fps: 10, span: 1.2, loop: true, note: 'Kuda-kuda bertarung, dari video Terkena Serangan.' },

  { name: 'b_pukulan1', slot: 'Kombo pukulan', title: 'Pukulan kanan', src: 'hijau', frames: R(28, 37), fps: 28, span: 1.3, note: 'Pukulan lurus cepat, tanpa efek.' },
  { name: 'b_pukulan2', slot: 'Kombo pukulan', title: 'Pukulan kiri', src: 'hijau', frames: R(37, 44), fps: 28, span: 1.3, note: 'Pukulan tangan satunya, tanpa efek.' },
  { name: 'b_pukulan3', slot: 'Kombo pukulan', title: 'Pukulan kanan kedua', src: 'hijau', frames: R(44, 52), fps: 28, span: 1.3, note: 'Menyambung dari pukulan kiri.' },
  { name: 'b_pukulan_beruntun', slot: 'Kombo pukulan', title: 'Pukulan beruntun', src: 'gelap', frames: R(4, 43), fps: 30, span: 1.4, note: 'Banyak pukulan cepat. Latar videonya gelap.' },
  { name: 'b_cakar1', slot: 'Kombo pukulan', title: 'Cakar listrik 1', src: 'cakar', frames: R(48, 69), fps: 28, span: 1.7, note: 'Sabetan listrik dari atas ke bawah.' },
  { name: 'b_cakar2', slot: 'Kombo pukulan', title: 'Cakar listrik 2', src: 'cakar', frames: R(70, 97), fps: 28, span: 1.7, note: 'Sabetan kedua, percikannya lebih besar.' },
  { name: 'b_cakar3', slot: 'Kombo pukulan', title: 'Cakar listrik besar', src: 'cakar', frames: R(96, 137), fps: 28, span: 1.7, note: 'Sabetan dua tangan sebagai penutup kombo.' },
  { name: 'b_pukulan_tanah', slot: 'Kombo pukulan', title: 'Pukulan ke tanah', src: 'hijau', frames: R(116, 148), fps: 28, span: 1.3, note: 'Mendarat sambil memukul tanah.' },

  { name: 'b_tendangan1', slot: 'Kombo tendangan', title: 'Tendangan tinggi 1', src: 'tendangan', frames: R(6, 19), fps: 28, span: 1.6, note: 'Tendangan depan dengan ledakan cahaya.' },
  { name: 'b_tendangan2', slot: 'Kombo tendangan', title: 'Tendangan tinggi 2', src: 'tendangan', frames: R(19, 29), fps: 28, span: 1.6, note: 'Tendangan kedua, langsung menyambung.' },
  { name: 'b_tendangan3', slot: 'Kombo tendangan', title: 'Tendangan tinggi 3', src: 'tendangan', frames: R(30, 41), fps: 28, span: 1.6, note: 'Tendangan ketiga dengan jejak melengkung.' },
  { name: 'b_tendangan_putar', slot: 'Kombo tendangan', title: 'Tendangan putar berantai', src: 'tendangan_gelap', frames: R(106, 155), fps: 30, span: 1.6, note: 'Berputar beberapa kali lalu menendang tinggi. Latar videonya gelap, jadi jejaknya masih sedikit berbercak.' },
  { name: 'b_tendangan_balik', slot: 'Kombo tendangan', title: 'Tendangan balik', src: 'gelap', frames: R(44, 59), fps: 28, span: 1.5, note: 'Memutar badan lalu menendang. Latar videonya gelap.' },
  { name: 'b_tendangan_atas', slot: 'Kombo tendangan', title: 'Tendangan ke atas', src: 'hijau', frames: R(96, 118), fps: 28, span: 1.3, note: 'Kaki diayun tinggi sampai badan terangkat.' },

  { name: 'b_tendangan_terbang', slot: 'Serangan udara', title: 'Tendangan terbang', src: 'hijau', frames: R(54, 76), fps: 28, span: 1.4, note: 'Melompat dan menendang lurus di udara.' },
  { name: 'b_sapuan', slot: 'Slide', title: 'Sapuan rendah', src: 'hijau', frames: R(76, 100), fps: 28, span: 1.4, note: 'Merunduk dengan kaki lurus ke depan.' },

  { name: 'b_skill_sinar', slot: 'Skill Q', title: 'Sinar listrik baru', src: 'area', frames: R(6, 76, 2), fps: 22, span: 1.9, note: 'Listrik dikumpulkan di tangan lalu ditembakkan dua kali.' },
  { name: 'b_dorong', slot: 'Skill Q', title: 'Dorongan telapak', src: 'dorong', frames: R(28, 126, 2), fps: 24, span: 1.3, note: 'Gerakannya saja, sinarnya bisa digambar oleh game.' },
  { name: 'b_dorong2', slot: 'Skill Q', title: 'Dorongan telapak 2', src: 'dorong_gelap', frames: R(18, 114, 2), fps: 24, span: 1.4, note: 'Gerakannya saja, kuda-kuda lebih rendah. Latar videonya gelap.' },
  { name: 'b_skill_cakar', slot: 'Skill E', title: 'Rangkaian cakar listrik', src: 'cakar', frames: R(34, 144, 2), fps: 24, span: 1.7, note: 'Tiga sabetan sekaligus dalam satu skill.' },
  { name: 'b_skill_area', slot: 'Skill R', title: 'Petir area', src: 'area', frames: R(76, 180, 2), fps: 22, span: 1.6, note: 'Petir turun dari langit dan mengenai sekeliling.' },

  { name: 'b_terluka', slot: 'Terluka', title: 'Terluka baru', src: 'kena', frames: R(17, 58), fps: 26, span: 1.3, note: 'Kepala terpental, terhuyung, lalu kembali siaga.' },
  { name: 'b_menang', slot: 'Menang', title: 'Mengangkat tangan', src: 'menang', frames: R(28, 95, 2), fps: 12, span: 1.2, note: 'Tersenyum, mengangkat kepalan, lalu berpose.' }
];

// Animasi yang sekarang ada di game, ikut ditampilkan untuk dibandingkan
const SEKARANG = ['santai', 'jab', 'pukulan2', 'pukulan3', 'pukulan4', 'pukulan_ledakan', 'tendangan_depan', 'tendangan_samping', 'skill_listrik', 'skill_tornado', 'finisher', 'terluka', 'menang'];

module.exports = { VIDEOS, ANIMS, SEKARANG };
