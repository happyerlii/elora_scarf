/* ===== Konfigurasi (ubah di sini) ===== */
const CONFIG = {
  WA_ADMIN: "6281252248624",   // nomor WhatsApp admin, format 62xxxxxxxxxx
  WA_WEBHOOK: "",              // URL backend/gateway WhatsApp (opsional), kosongkan jika belum ada
  ALAMAT: "Jl. Melati No. 12, Surabaya, Jawa Timur 60111",  // dipakai untuk peta otomatis dan footer
  DEMO_MENIT: 1,               // simulasi lacak: tiap tahap berganti setiap N menit
  JEDA_SLIDE: 4000,            // jeda antar slide beranda (milidetik)
  DEBUG: true                  // true = tampilkan bar merah jika ada error. Ubah ke false sebelum dikumpulkan
};
const SUMBER_WILAYAH = ["https://emsifa.github.io/api-wilayah-indonesia/api/", "https://www.emsifa.com/api-wilayah-indonesia/api/"];

if (CONFIG.DEBUG) {
  const lapor = pesan => {
    let b = document.getElementById("debugBar");
    if (!b) { b = document.createElement("div"); b.id = "debugBar"; b.className = "debug-bar"; document.body.appendChild(b); }
    b.textContent = "Error: " + pesan;
  };
  window.addEventListener("error", e => lapor(`${e.message} (${(e.filename || "").split("/").pop()}:${e.lineno})`));
  window.addEventListener("unhandledrejection", e => lapor(e.reason?.message || e.reason));
}

/* ===== Data ===== */
const KATEGORI = ["Semua", "Pashmina", "Segi Empat", "Instan", "Aksesoris"];
const PALET = {
  manis:   [["Dusty Pink", "#f0b8c6"], ["Baby Blue", "#bcd9ea"], ["Lilac", "#cdbbe6"], ["Peach", "#f8cdb4"], ["Cream", "#f5e6d3"]],
  netral:  [["Hitam", "#3a3236"], ["Putih Tulang", "#f4efe9"], ["Mocca", "#b99a86"], ["Abu Muda", "#c9c5c8"]],
  earth:   [["Sage", "#b5c4a8"], ["Terracotta", "#d89a85"], ["Mocca", "#b99a86"], ["Cream", "#f5e6d3"]],
  lembut:  [["Rose", "#e5a3b4"], ["Mauve", "#c7a1b5"], ["Navy", "#5d6d8a"], ["Dusty Mint", "#b9dccf"]],
  mutiara: [["Putih Mutiara", "#f7f3ee"], ["Champagne", "#ead9bf"], ["Rose Gold", "#e3b8a8"]]
};
const PERAWATAN = {
  standar: ["Cuci dengan tangan menggunakan air dingin dan deterjen lembut.", "Jangan dikucek keras atau diperas; cukup ditekan perlahan.", "Jemur di tempat teduh agar warna tidak pudar.", "Setrika dengan suhu rendah dari bagian dalam kain."],
  halus: ["Cuci tangan terpisah dari pakaian lain dengan deterjen lembut.", "Jangan direndam lama dan jangan memakai pemutih.", "Keringkan dengan diangin-anginkan, hindari mesin pengering.", "Setrika suhu rendah dengan alas kain tipis."],
  plisket: ["Cuci tangan dengan air dingin, jangan diperas keras.", "Gulung dengan handuk untuk menyerap air, lalu jemur di tempat teduh.", "Tidak perlu disetrika agar lipatan plisket tetap rapi.", "Simpan dengan digulung, bukan dilipat."],
  rajut: ["Cuci tangan dengan air dingin, jangan dikucek.", "Peras ringan dengan handuk lalu jemur mendatar agar tidak melar.", "Hindari menggantung saat masih basah.", "Tidak perlu disetrika."],
  aksesoris: ["Simpan di tempat kering dan terpisah dari perhiasan lain.", "Hindari terkena air, parfum, dan hairspray.", "Lap dengan kain lembut yang sedikit lembap bila kotor.", "Lepas sebelum mencuci hijab."]
};
const P = (id, nama, kat, harga, warna, desk, bahan, rawat, palet, ulasan = []) => ({ id, nama, kat, harga, warna, desk, bahan, rawat, palet, ulasan });
const PRODUK = [
  P(1, "Pashmina Ceruty Babydoll", "Pashmina", 69000, "#f7d3dd", "Pashmina ceruty babydoll yang ringan, jatuh, dan mudah dibentuk. Tidak menerawang dan nyaman untuk seharian.", ["Bahan: ceruty babydoll premium", "Ukuran: 175 × 75 cm", "Karakter: ringan, jatuh, tidak menerawang"], "standar", "manis", [{ n: "Salsa", r: 5, t: "Bahannya adem banget, warnanya cantik!" }, { n: "Rani", r: 4, t: "Jatuhnya bagus, mudah ditata." }]),
  P(2, "Pashmina Silk Premium", "Pashmina", 125000, "#e8dcf3", "Pashmina silk dengan kilau lembut dan elegan. Cocok untuk acara spesial maupun kerja.", ["Bahan: silk satin lembut", "Ukuran: 175 × 75 cm", "Karakter: kilau halus, jatuh elegan"], "halus", "lembut", [{ n: "Dewi", r: 5, t: "Mewah tapi tetap ringan di kepala." }]),
  P(3, "Segi Empat Voal Ultrafine", "Segi Empat", 55000, "#fde6d8", "Voal ultrafine dengan tepi jahit rapi. Mudah dilipat, tidak licin, dan tegak sepanjang hari.", ["Bahan: voal ultrafine", "Ukuran: 115 × 115 cm", "Karakter: tegak, tidak licin, tepi jahit rapi"], "standar", "manis", [{ n: "Nadia", r: 5, t: "Best seller banget, sudah beli 3 warna." }, { n: "Mita", r: 5, t: "Jahitan rapi dan tidak licin." }]),
  P(4, "Segi Empat Satin Silk", "Segi Empat", 89000, "#f9d9e4", "Satin silk yang berkilau halus dengan jatuh yang cantik. Cocok untuk gaya manis dan feminin.", ["Bahan: satin silk", "Ukuran: 110 × 110 cm", "Karakter: berkilau halus, jatuh cantik"], "halus", "lembut", [{ n: "Aulia", r: 4, t: "Mengkilap cantik, perlu peniti ekstra." }]),
  P(5, "Bergo Instan Jersey", "Instan", 59000, "#d9ecf0", "Bergo instan berbahan jersey yang stretch dan adem. Tinggal pakai, praktis untuk buru-buru.", ["Bahan: jersey premium stretch", "Ukuran: all size (fit L), panjang ± 55 cm", "Karakter: adem, elastis, tanpa peniti"], "standar", "netral", [{ n: "Tika", r: 5, t: "Praktis banget buat kuliah pagi." }, { n: "Lia", r: 4, t: "Nyaman, tidak bikin pengap." }]),
  P(6, "Khimar Syari 2 Layer", "Instan", 149000, "#e6dcf7", "Khimar syari dua layer yang menutup dada dengan anggun. Bahan wolfis premium yang ringan.", ["Bahan: wolfis premium", "Ukuran: panjang depan ± 90 cm", "Karakter: dua layer, menutup dada, ringan"], "standar", "netral", [{ n: "Zahra", r: 5, t: "Adem dan menutup sempurna." }]),
  P(7, "Inner Ciput Rajut", "Aksesoris", 25000, "#fff0d9", "Inner ciput rajut yang menyerap keringat dan menahan hijab agar tidak melorot.", ["Bahan: rajut stretch", "Ukuran: all size", "Karakter: menyerap keringat, tidak mudah melorot"], "rajut", "netral", [{ n: "Putri", r: 4, t: "Murah dan bagus, tidak gerah." }]),
  P(8, "Bros Mutiara Mini Set", "Aksesoris", 35000, "#fbe0e6", "Satu set bros mutiara mini berisi 3 buah. Mempercantik hijab tanpa terlihat ramai.", ["Isi: 3 bros", "Material: mutiara sintetis dengan peniti stainless", "Ukuran: diameter ± 1,2 cm"], "aksesoris", "mutiara"),
  P(9, "Pashmina Plisket Premium", "Pashmina", 79000, "#f1dcea", "Pashmina plisket dengan tekstur bergelombang halus. Praktis karena tidak perlu disetrika.", ["Bahan: plisket premium", "Ukuran: 175 × 70 cm", "Karakter: bertekstur, praktis, tidak mudah kusut"], "plisket", "earth", [{ n: "Alya", r: 5, t: "Plisketnya rapi, tidak perlu setrika." }]),
  P(10, "Pashmina Diamond Crepe", "Pashmina", 85000, "#e3e0ea", "Pashmina diamond crepe yang tebal tapi tetap ringan, tidak licin, dan tidak menerawang.", ["Bahan: diamond crepe", "Ukuran: 175 × 75 cm", "Karakter: tidak licin, tidak menerawang, mudah ditata"], "standar", "netral", [{ n: "Sinta", r: 5, t: "Tebal tapi tetap adem." }, { n: "Rina", r: 4, t: "Bahannya tidak licin." }]),
  P(11, "Pashmina Rawis Katun", "Pashmina", 49000, "#f4e6d4", "Pashmina katun dengan ujung rawis yang santai. Adem untuk kegiatan harian.", ["Bahan: katun rawis", "Ukuran: 170 × 70 cm", "Karakter: adem, sedikit bertekstur, ujung rawis"], "standar", "earth"),
  P(12, "Segi Empat Paris Premium", "Segi Empat", 59000, "#fadbe0", "Segi empat paris premium dengan sedikit kaku sehingga mudah dibentuk dan tegak.", ["Bahan: katun paris premium", "Ukuran: 110 × 110 cm", "Karakter: kaku ringan, mudah dibentuk"], "standar", "manis", [{ n: "Wulan", r: 5, t: "Kakunya pas, mudah dibentuk." }]),
  P(13, "Segi Empat Cotton Voile Motif", "Segi Empat", 65000, "#e8f0e2", "Cotton voile dengan motif bunga kecil yang kalem. Lembut dan adem dipakai seharian.", ["Bahan: cotton voile print", "Ukuran: 115 × 115 cm", "Karakter: lembut, motif bunga kecil, adem"], "standar", "lembut", [{ n: "Citra", r: 4, t: "Motifnya lucu dan kalem." }]),
  P(14, "Segi Empat Organza Lace", "Segi Empat", 95000, "#f6e3ef", "Organza dengan list lace yang tampil mewah. Cocok untuk acara spesial dan wisuda.", ["Bahan: organza dengan list lace", "Ukuran: 110 × 110 cm", "Karakter: tampil mewah, cocok untuk acara"], "halus", "manis"),
  P(15, "Bergo Maryam Wolfis", "Instan", 69000, "#dfe6f0", "Bergo maryam wolfis yang tidak menerawang. Tinggal pakai tanpa peniti.", ["Bahan: wolfis lembut", "Ukuran: all size, panjang ± 60 cm", "Karakter: tidak menerawang, tanpa peniti"], "standar", "netral", [{ n: "Eka", r: 5, t: "Nyaman dipakai seharian." }]),
  P(16, "Hijab Instan Pet Antem", "Instan", 75000, "#fde0d6", "Hijab instan dengan pet antem agar bentuk depan tetap rapi dan terjaga.", ["Bahan: jersey dengan pet antem", "Ukuran: all size", "Karakter: pet menjaga bentuk, praktis"], "standar", "manis", [{ n: "Devi", r: 4, t: "Pet-nya kokoh, praktis." }]),
  P(17, "Pashmina Instan Ceruty", "Instan", 72000, "#ecdff2", "Pashmina instan berbahan ceruty. Tampilan pashmina yang langsung pakai tanpa ribet.", ["Bahan: ceruty babydoll", "Ukuran: panjang ± 150 cm, lingkar kepala elastis", "Karakter: bentuk pashmina, langsung pakai"], "standar", "lembut"),
  P(18, "Khimar Cadar Syari Tali", "Instan", 115000, "#e2e8e0", "Khimar syari dengan tali dan cadar, menutup dada dengan nyaman dan tidak mudah bergeser.", ["Bahan: wolfis premium", "Ukuran: panjang depan ± 100 cm", "Karakter: tali kuat, ada cadar, menutup sempurna"], "standar", "netral", [{ n: "Hana", r: 5, t: "Tali kuat, bahannya adem." }]),
  P(19, "Ciput Antem Tali", "Aksesoris", 32000, "#fdeedd", "Ciput antem dengan tali pengikat di belakang. Menahan hijab agar tidak melorot.", ["Bahan: katun spandex", "Ukuran: all size, tali pengikat belakang", "Karakter: adem, menahan hijab, menyerap keringat"], "rajut", "netral"),
  P(20, "Hijab Pin Magnet Set", "Aksesoris", 39000, "#f8e5ea", "Satu set pin magnet berisi 4 buah. Merapikan hijab tanpa meninggalkan lubang di kain.", ["Isi: 4 pin magnet", "Material: magnet kuat berlapis logam anti karat", "Ukuran: diameter ± 1,5 cm"], "aksesoris", "mutiara", [{ n: "Farah", r: 5, t: "Magnetnya kuat, tidak bikin lubang." }])
];

/* Cerita awal halaman "Apa Kata Mereka". Ganti dengan cerita pelanggan yang asli */
const MASUKAN_AWAL = [
  { n: "Salsa A.", r: 5, jenis: "ulasan", t: "Packing rapi dan ada kartu ucapan manis. Pasti beli lagi!", tgl: "2026-10-12" },
  { n: "Rani P.", r: 5, jenis: "ulasan", t: "Admin ramah, barang sesuai foto.", tgl: "2026-10-20" },
  { n: "Dewi K.", r: 5, jenis: "ulasan", t: "Pengiriman cepat, hijabnya lembut sekali.", tgl: "2026-10-28" },
  { n: "Nadia F.", r: 4, jenis: "saran", t: "Semoga ada pilihan warna lebih banyak untuk pashmina, dan ukuran jumbo untuk segi empat.", tgl: "2026-11-02", balas: "Terima kasih, Kak! Saran warna dan ukuran jumbo sudah kami catat untuk koleksi berikutnya 🌷" },
  { n: "Mita S.", r: 5, jenis: "ulasan", t: "Langganan di sini, selalu puas.", tgl: "2026-11-08" },
  { n: "Bayu R.", r: 4, jenis: "kritik", t: "Warna Sage terlihat lebih terang dari foto. Semoga foto produknya makin akurat.", tgl: "2026-11-14", balas: "Terima kasih masukannya, Kak. Kami sedang memperbaiki foto produk dengan cahaya alami agar warnanya lebih akurat 🙏" }
];
const JENIS = { ulasan: ["💗", "Ulasan"], saran: ["💡", "Saran"], kritik: ["🌱", "Kritik"] };
const WARNA_AVATAR = ["#e79cb2", "#b8a1d9", "#8fc4b5", "#e9a98f", "#8fb3d9"];

const GRATIS_ONGKIR = 250000;
const JAWA = ["31", "32", "33", "34", "35", "36"];
const VOUCHER = [
  { kode: "ELORA10",      tipe: "persen",  nilai: 10,    maks: 30000, min: 100000, ket: "Diskon 10% (maks. Rp30.000)" },
  { kode: "HEMAT15K",     tipe: "nominal", nilai: 15000,               min: 150000, ket: "Potongan Rp15.000" },
  { kode: "GRATISONGKIR", tipe: "ongkir",                              min: 50000,  ket: "Gratis ongkir" },
  { kode: "MAKASIH5",     tipe: "nominal", nilai: 5000,                min: 50000,  ket: "Potongan Rp5.000 (terima kasih atas masukanmu)" }
];
const KURIR = { reguler: "Reguler (2–5 hari)", express: "Express (1–2 hari)" };
const TAHAP = ["Pesanan dikonfirmasi", "Sedang dikemas", "Dalam pengiriman", "Pesanan tiba"];

/* Metode pembayaran. GANTI nomor rekening/e-wallet dan atas nama dengan data toko yang asli */
const ATAS_NAMA = "Elora Scarf";
const METODE = {
  transfer: { label: "Transfer Bank", opsi: [["bca", "BCA", "1234567890"], ["mandiri", "Mandiri", "1230004567890"], ["bni", "BNI", "0123456789"], ["bri", "BRI", "012301004567890"], ["bsi", "BSI", "7123456789"]] },
  ewallet:  { label: "E-Wallet", opsi: [["gopay", "GoPay", "081234567890"], ["ovo", "OVO", "081234567890"], ["dana", "DANA", "081234567890"], ["shopeepay", "ShopeePay", "081234567890"], ["linkaja", "LinkAja", "081234567890"]] },
  cod:      { label: "Bayar di Tempat (COD)", opsi: [] }
};
const kanalInfo = (bayar, kanal) => METODE[bayar].opsi.find(x => x[0] === kanal);
const labelBayar = o => { const k = kanalInfo(o.bayar, o.kanal); return METODE[o.bayar].label + (k ? " - " + k[1] : ""); };

/* ===== Ilustrasi hijab bawaan (SVG), dipakai jika foto asli belum ada ===== */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    .map(v => Math.max(0, Math.min(255, v + amt)).toString(16).padStart(2, "0")).join("");
}
function ilustrasi(p) {
  const a = shade(p.warna, -30), b = shade(p.warna, -60), kulit = "#fbe3d6";
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(p.warna, 14)}"/><stop offset="1" stop-color="${p.warna}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/>`;
  if (p.kat === "Aksesoris") {
    s += /Bros|Pin/.test(p.nama)
      ? [[145, 205], [200, 180], [255, 205]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34" fill="#fff" stroke="${a}" stroke-width="4"/><circle cx="${x - 10}" cy="${y - 10}" r="9" fill="#fff" opacity=".7"/>`).join("")
      : `<path d="M105 270 C105 110 295 110 295 270 Z" fill="${a}"/><path d="M130 255 C140 160 260 160 270 255" fill="none" stroke="${b}" stroke-width="5" stroke-dasharray="9 9"/>`;
  } else {
    const dasar = p.kat === "Instan" ? 335 : 400;
    s += `<path d="M200 60 C120 60 92 130 92 210 C92 280 64 ${dasar - 60} 44 ${dasar} L356 ${dasar} C336 ${dasar - 60} 308 280 308 210 C308 130 280 60 200 60 Z" fill="${a}"/>`;
    if (p.kat === "Pashmina") s += `<path d="M110 300 C150 270 170 330 210 300 S270 280 300 310 M95 350 C140 320 170 380 215 350 S280 335 320 360" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
    if (p.kat === "Segi Empat") s += `<path d="M120 290 L200 365 L280 290" fill="none" stroke="${b}" stroke-width="6" stroke-linejoin="round" opacity=".7"/><circle cx="200" cy="300" r="9" fill="#fff" stroke="${b}" stroke-width="3"/>`;
    if (p.kat === "Instan") s += `<path d="M110 300 Q200 335 290 300" fill="none" stroke="${b}" stroke-width="5" opacity=".6"/>`;
    s += `<ellipse cx="200" cy="190" rx="62" ry="78" fill="${kulit}"/><path d="M172 188 q10 8 20 0 M208 188 q10 8 20 0" fill="none" stroke="#a07a7f" stroke-width="4" stroke-linecap="round"/><path d="M188 222 q12 10 24 0" fill="none" stroke="#e48fa6" stroke-width="4" stroke-linecap="round"/><circle cx="165" cy="212" r="10" fill="#f6b6c4" opacity=".6"/><circle cx="235" cy="212" r="10" fill="#f6b6c4" opacity=".6"/>`;
  }
  return "data:image/svg+xml;utf8," + encodeURIComponent(s + "</svg>");
}
const ILUSTRASI = Object.fromEntries(PRODUK.map(p => [p.id, ilustrasi(p)]));

/* ===== Util ===== */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const rp = n => "Rp" + n.toLocaleString("id-ID");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bintang = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
const rata = arr => arr.length ? arr.reduce((a, b) => a + b.r, 0) / arr.length : 0;
const nilaiStr = r => r ? r.toFixed(1).replace(".", ",") : "Baru";
const judul = s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
const hpWA = h => { let n = String(h).replace(/\D/g, ""); if (n.startsWith("0")) n = "62" + n.slice(1); return n; };
const waktuStr = t => new Date(t).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const tglStr = t => t ? new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "";
const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const muat = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
/* Coba foto asli di folder gambar/ (1.jpg sampai 20.jpg). Jika tidak ada, pakai ilustrasi bawaan. */
const foto = p => `<img src="gambar/${p.id}.jpg" alt="${esc(p.nama)}" loading="lazy" data-pid="${p.id}">`;
/* Jika foto asli tidak ada, pakai ilustrasi bawaan (tanpa atribut onerror, supaya aman untuk CSP) */
document.addEventListener("error", e => {
  const img = e.target;
  if (img instanceof HTMLImageElement && img.dataset.pid && !img.dataset.sudah) {
    img.dataset.sudah = "1";
    img.src = ILUSTRASI[img.dataset.pid];
  }
}, true);
/* ===== State (dibagi antar halaman lewat localStorage) ===== */
let keranjang = muat("elora_keranjang", [])
  .filter(i => { const p = PRODUK.find(x => x.id === i.id); return p && PALET[p.palet].some(c => c[0] === i.warna); });
let masukan = muat("elora_masukan", MASUKAN_AWAL);
const ulasanTambahan = muat("elora_ulasan_produk", {});
PRODUK.forEach(p => p.ulasan.push(...(ulasanTambahan[p.id] || [])));
let pesanan = muat("elora_pesanan", []);
let voucherKode = muat("elora_voucher", "");
let renderUlang = () => {};

const subtotalKeranjang = () => keranjang.reduce((s, i) => s + PRODUK.find(p => p.id === i.id).harga * i.qty, 0);
function simpanKeranjang() { simpan("elora_keranjang", keranjang); perbaruiLencana(); renderUlang(); }
function perbaruiLencana() { const e = $("#jumlahKeranjang"); if (e) e.textContent = keranjang.reduce((s, i) => s + i.qty, 0); }

let timerToast;
function toast(pesan) {
  const t = $("#toast"); t.textContent = pesan; t.classList.add("tampil");
  clearTimeout(timerToast); timerToast = setTimeout(() => t.classList.remove("tampil"), 2600);
}
/* Produk hanya bisa masuk keranjang jika warna sudah dipilih */
function tambah(id, qty = 1, warna) {
  const p = PRODUK.find(x => x.id === id); if (!p) return false;
  if (!warna || !PALET[p.palet].some(c => c[0] === warna)) { toast("Pilih warna dulu ya 🎨"); return false; }
  const item = keranjang.find(i => i.id === id && i.warna === warna);
  item ? item.qty = Math.min(20, item.qty + qty) : keranjang.push({ id, qty, warna });
  simpanKeranjang(); toast(`Ditambahkan ke keranjang (warna ${warna}) 🛍️`);
  return true;
}
function ubahQty(idx, d) {
  const i = keranjang[idx]; if (!i) return;
  i.qty = Math.min(20, i.qty + d);
  if (i.qty < 1) keranjang.splice(idx, 1);
  simpanKeranjang();
}

/* ===== Voucher dan hitungan ===== */
function infoVoucher(sub) {
  const v = VOUCHER.find(x => x.kode === voucherKode);
  if (!v) return { kelas: "", teks: "" };
  if (sub < v.min) return { kelas: "gagal", teks: `Kode ${v.kode} tersimpan. Tambah belanja ${rp(v.min - sub)} lagi (min. ${rp(v.min)}) agar diskon aktif.` };
  return { kelas: "ok", teks: "✓ " + v.ket };
}
function pakaiKode(input, sub) {
  const kode = String(input).trim().toUpperCase();
  if (!kode) { voucherKode = ""; simpan("elora_voucher", ""); return { kelas: "", teks: "" }; }
  if (!VOUCHER.some(x => x.kode === kode)) { voucherKode = ""; simpan("elora_voucher", ""); return { kelas: "gagal", teks: "Kode promo tidak ditemukan." }; }
  voucherKode = kode; simpan("elora_voucher", kode);
  return infoVoucher(sub);
}
const tarif = o => (JAWA.includes(o.prov?.id) || /jakarta|jawa|banten|yogyakarta/i.test(o.prov?.nama || "")) ? { reguler: 15000, express: 30000 } : { reguler: 35000, express: 55000 };
const voucherOk = (o, sub) => { const v = VOUCHER.find(x => x.kode === o.voucher); return v && sub >= v.min ? v : null; };
const hitungDiskon = (o, sub) => { const v = voucherOk(o, sub); if (!v) return 0; return v.tipe === "persen" ? Math.min(Math.round(sub * v.nilai / 100), v.maks) : v.tipe === "nominal" ? v.nilai : 0; };
const hitungOngkir = (o, sub) => { const v = voucherOk(o, sub); if (v && v.tipe === "ongkir") return 0; return sub >= GRATIS_ONGKIR && o.kurir === "reguler" ? 0 : tarif(o)[o.kurir]; };
const hitungTotal = (o, sub) => Math.max(0, sub - hitungDiskon(o, sub)) + hitungOngkir(o, sub);

/* ===== Header dan footer bersama (edit menu di sini) ===== */
const MENU = [["tentang.html", "Tentang Kami"], ["produk.html", "Produk"], ["lacak.html", "Lacak Pesanan"], ["ulasan.html", "Apa Kata Mereka"], ["kontak.html", "Kontak"], ["faq.html", "FAQ"]];
function pasangLayout() {
  const gagal = document.getElementById("muatGagal"); if (gagal) gagal.remove();
  const aktif = location.pathname.split("/").pop() || "index.html";
  document.body.insertAdjacentHTML("afterbegin", `
    <a class="lewati" href="#isi">Lewati ke konten</a>
    <div class="promo-bar"><p>🎀 Promo spesial! Klik kode <button type="button" class="kode-salin" data-salin="ELORA10" title="Klik untuk memakai kode">ELORA10</button> diskon 10% (min. belanja Rp100.000)</p></div>
    <header class="header"><div class="wadah header-isi">
      <a href="index.html" class="logo" aria-label="Elora Scarf, ke beranda">Elora<span> Scarf</span></a>
      <form class="cari" role="search" action="produk.html" method="get">
        <label for="cari" class="sr">Cari produk</label>
        <input type="search" id="cari" name="q" placeholder="Cari pashmina, voal, bergo…" autocomplete="off">
        <button type="submit" aria-label="Cari">🔍</button>
      </form>
      <nav class="nav" id="nav" aria-label="Navigasi utama">${MENU.map(([h, t]) => `<a href="${h}" ${h === aktif ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
      <a class="btn-ikon keranjang-link" href="keranjang.html" aria-label="Lihat keranjang">🛍️<span class="lencana" id="jumlahKeranjang">0</span></a>
      <button type="button" class="btn-ikon menu-toggle" id="btnMenu" aria-label="Buka menu" aria-expanded="false">☰</button>
    </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer"><div class="wadah">
      <div class="footer-grid">
        <section>
          <a href="index.html" class="logo">Elora<span> Scarf</span></a>
          <h3>About Us</h3>
          <p>Elora Scarf adalah brand hijab lokal sejak 2022. Kami memilih bahan satu per satu agar nyaman dipakai seharian dan tetap tampil manis.</p>
          <p><a href="tentang.html">Baca cerita kami →</a></p>
        </section>
        <section>
          <h3>Alamat</h3>
          <p>📍 ${CONFIG.ALAMAT}</p>
          <p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.ALAMAT)}" target="_blank" rel="noopener">Buka di Google Maps</a></p>
        </section>
        <section>
          <h3>Kontak</h3>
          <p>📞 <a href="tel:+${CONFIG.WA_ADMIN}">0${CONFIG.WA_ADMIN.slice(2)}</a></p>
          <p>✉️ <a href="mailto:halo@elorascarf.vercel.app">halo@elorascarf.vercel.app</a></p>
          <p>📷 <a href="https://instagram.com/elorascarf" target="_blank" rel="noopener">@elorascarf</a></p>
        </section>
        <section>
          <h3>Information</h3>
          <ul>
            <li><a href="produk.html">Produk</a></li>
            <li><a href="lacak.html">Lacak Pesanan</a></li>
            <li><a href="ulasan.html">Apa Kata Mereka</a></li>
            <li><a href="faq.html">FAQ</a></li>
            <li><a href="kontak.html">Kontak dan Lokasi</a></li>
          </ul>
        </section>
        <section>
          <h3>Customer Service</h3>
          <p>Senin – Sabtu: 09.00 – 20.00 WIB</p>
          <p>Minggu: 10.00 – 17.00 WIB</p>
          <p><a class="btn wa kecil" href="${linkWA(CONFIG.WA_ADMIN, "Halo Elora Scarf, saya ingin bertanya.")}" target="_blank" rel="noopener">💬 Chat CS via WhatsApp</a></p>
        </section>
      </div>
      <p class="footer-bawah">© 2026 Elora Scarf. Semua hak dilindungi.</p>
    </div></footer>
    <dialog class="modal" id="modalProduk" aria-labelledby="mpJudul">
      <div class="modal-isi">
        <button type="button" class="tutup" data-tutup aria-label="Tutup">✕</button>
        <div id="isiModal"></div>
      </div>
    </dialog>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  $("#btnMenu").onclick = e => { const b = $("#nav").classList.toggle("buka"); e.currentTarget.setAttribute("aria-expanded", b); };
  const dlg = $("#modalProduk");
  dlg.addEventListener("click", e => { if (e.target === dlg) tutupModal(); });
  dlg.addEventListener("close", () => { document.body.style.overflow = ""; });
}

/* ===== Komponen ===== */
const kartuProduk = p => `<article class="kartu-produk">
  <a class="foto" style="background:${p.warna}" href="detail.html?id=${p.id}" data-detail="${p.id}" aria-label="Lihat detail ${esc(p.nama)}">${foto(p)}</a>
  <div class="info-produk">
    <small>${p.kat}</small>
    <h3><a href="detail.html?id=${p.id}" data-detail="${p.id}">${esc(p.nama)}</a></h3>
    <div class="rating-baris"><span class="bintang">${bintang(rata(p.ulasan))}</span> ${nilaiStr(rata(p.ulasan))} (${p.ulasan.length})</div>
    <div class="harga">${rp(p.harga)}</div>
    <div class="aksi-kartu">
      <a class="btn garis kecil" href="detail.html?id=${p.id}" data-detail="${p.id}">Detail</a>
      <button type="button" class="btn kecil" data-tambah="${p.id}">+ Keranjang</button>
    </div>
  </div></article>`;
const kartuUlasan = u => `<div class="ulasan"><header><strong>${esc(u.n)}</strong><span class="bintang">${bintang(u.r)}</span></header><p>${esc(u.t)}</p></div>`;
const kartuMasukan = m => {
  const j = JENIS[m.jenis] ? m.jenis : "ulasan", [ik, lb] = JENIS[j], nama = String(m.n || "Pelanggan");
  return `<article class="kartu-masukan">
    <header><span class="avatar" style="background:${WARNA_AVATAR[nama.charCodeAt(0) % WARNA_AVATAR.length]}">${esc(nama.trim().charAt(0).toUpperCase())}</span>
      <div><strong>${esc(nama)}</strong><small>${tglStr(m.tgl)}</small></div><span class="tag ${j}">${ik} ${lb}</span></header>
    <p class="bintang">${bintang(m.r)}</p><p>${esc(m.t)}</p>
    ${m.balas ? `<p class="balasan"><strong>Elora membalas:</strong> ${esc(m.balas)}</p>` : ""}</article>`;
};

/* ===== Halaman: Beranda ===== */
function halamanBeranda() {
  $$(".slide-visual").forEach(v => v.innerHTML = v.dataset.produk.split(",").map(id => {
    const p = PRODUK.find(x => x.id === +id);
    return p ? `<div class="lengkung" style="background:${p.warna}">${foto(p)}</div>` : "";
  }).join(""));
  const r = rata(masukan);
  $("#bintangHero").textContent = bintang(r); $("#nilaiHero").textContent = nilaiStr(r); $("#jumlahHero").textContent = `(${masukan.length} cerita)`;
  const top = [...PRODUK].sort((a, b) => rata(b.ulasan) - rata(a.ulasan) || b.ulasan.length - a.ulasan.length).slice(0, 4);
  $("#produkFavorit").innerHTML = top.map(kartuProduk).join("");
  pasangSlider();
}
function pasangSlider() {
  const slider = $("#slider"), slides = $$(".slide", slider), dots = $("#dots");
  let i = 0, timer = null;
  const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  dots.innerHTML = slides.map((_, k) => `<button type="button" class="dot" data-slide="${k}" aria-label="Slide ${k + 1}"></button>`).join("");
  const tampil = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle("aktif", k === i); s.setAttribute("aria-hidden", k !== i); });
    $$(".dot", dots).forEach((d, k) => d.setAttribute("aria-current", k === i));
  };
  const henti = () => clearInterval(timer);
  const mulai = () => { henti(); if (!kurangiGerak) timer = setInterval(() => tampil(i + 1), CONFIG.JEDA_SLIDE); };
  slider.addEventListener("mouseenter", henti); slider.addEventListener("mouseleave", mulai);
  slider.addEventListener("focusin", henti); slider.addEventListener("focusout", mulai);
  $("#sebelumnya").onclick = () => { tampil(i - 1); mulai(); };
  $("#berikutnya").onclick = () => { tampil(i + 1); mulai(); };
  dots.onclick = e => { const b = e.target.closest("[data-slide]"); if (b) { tampil(+b.dataset.slide); mulai(); } };
  let x0 = null;
  slider.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) { tampil(i + (dx < 0 ? 1 : -1)); mulai(); }
    x0 = null;
  });
  tampil(0); mulai();
}

/* ===== Halaman: Produk ===== */
function halamanProduk() {
  const u = new URLSearchParams(location.search);
  const f = { kat: KATEGORI.includes(u.get("kat")) ? u.get("kat") : "Semua", harga: "semua", urut: "populer", q: u.get("q") || "" };
  const cari = $("#cari"); cari.value = f.q;
  cari.form.addEventListener("submit", e => e.preventDefault());
  cari.addEventListener("input", () => { f.q = cari.value; tampil(); });
  const chip = () => $("#chipKategori").innerHTML = KATEGORI.map(k => `<button type="button" class="chip ${k === f.kat ? "aktif" : ""}" data-kat="${k}">${k}</button>`).join("");
  function tampil() {
    let h = PRODUK.filter(p => {
      const q = (p.nama + " " + p.kat + " " + p.desk).toLowerCase().includes(f.q.toLowerCase());
      let hg = true; if (f.harga !== "semua") { const [a, b] = f.harga.split("-").map(Number); hg = p.harga >= a && p.harga < b; }
      return q && hg && (f.kat === "Semua" || p.kat === f.kat);
    });
    h.sort((a, b) => f.urut === "murah" ? a.harga - b.harga : f.urut === "mahal" ? b.harga - a.harga : f.urut === "nama" ? a.nama.localeCompare(b.nama) : rata(b.ulasan) - rata(a.ulasan));
    $("#gridProduk").innerHTML = h.map(kartuProduk).join("");
    $("#kosong").hidden = h.length > 0;
    $("#infoHasil").textContent = `Menampilkan ${h.length} dari ${PRODUK.length} produk`;
  }
  $("#chipKategori").onclick = e => { const b = e.target.closest("[data-kat]"); if (b) { f.kat = b.dataset.kat; chip(); tampil(); } };
  $("#filterHarga").onchange = e => { f.harga = e.target.value; tampil(); };
  $("#urutan").onchange = e => { f.urut = e.target.value; tampil(); };
  $("#resetFilter").onclick = () => { Object.assign(f, { kat: "Semua", harga: "semua", urut: "populer", q: "" }); cari.value = ""; $("#filterHarga").value = "semua"; $("#urutan").value = "populer"; chip(); tampil(); };
  chip(); tampil();
}

/* ===== Detail produk: dipakai oleh jendela detail (dialog) dan halaman detail.html ===== */
function renderDetail(p, box, modal = false, minta = false) {
  const palet = PALET[p.palet], H = modal ? "h2" : "h1";
  let qty = 1, wi = -1, pesanWarna = minta ? "Pilih warna dulu ya 🎨" : "";
  function pastikanWarna() {
    if (wi >= 0) return true;
    const g = $(".g-warna", box), sw = $(".swatches", box);
    g.textContent = "Pilih warna dulu ya 🎨";
    sw.classList.remove("goyang"); void sw.offsetWidth; sw.classList.add("goyang");
    sw.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  function tampil() {
    const r = rata(p.ulasan), pesan = pesanWarna; pesanWarna = "";
    box.innerHTML = `
      <div class="detail">
        <div class="foto" style="background:${p.warna}">${foto(p)}</div>
        <div>
          <small>${p.kat}</small>
          <${H} ${modal ? 'id="mpJudul"' : ""}>${esc(p.nama)}</${H}>
          <p class="rating-baris"><span class="bintang">${bintang(r)}</span> ${r ? nilaiStr(r) : "Belum ada rating"} (${p.ulasan.length} ulasan)</p>
          <p class="harga" style="font-size:1.5rem;margin:.5rem 0">${rp(p.harga)}</p>
          <p>Pilih warna: <strong class="nama-warna">${wi >= 0 ? palet[wi][0] : "Belum dipilih"}</strong></p>
          <div class="swatches" role="group" aria-label="Pilihan warna">${palet.map(([n, hex], i) => `<button type="button" class="swatch ${i === wi ? "aktif" : ""}" style="--c:${hex}" data-warna="${i}" aria-label="Warna ${n}" aria-pressed="${i === wi}" title="${n}"></button>`).join("")}</div>
          <p class="galat g-warna" role="alert">${pesan}</p>
          <div style="display:flex;gap:.8rem;align-items:center;flex-wrap:wrap">
            <div class="qty"><button type="button" class="q-min" aria-label="Kurangi">−</button><span class="q-nilai">${qty}</span><button type="button" class="q-plus" aria-label="Tambah">+</button></div>
            <button type="button" class="btn t-tambah">+ Keranjang</button>
            <button type="button" class="btn garis t-beli">Beli Sekarang</button>
          </div>
          <div class="info-tab">
            <details open><summary>Deskripsi Produk</summary><p>${esc(p.desk)}</p></details>
            <details open><summary>Detail Bahan</summary><ul class="poin">${p.bahan.map(b => `<li>${esc(b)}</li>`).join("")}</ul></details>
            <details open><summary>Cara Perawatan</summary><ul class="poin">${PERAWATAN[p.rawat].map(b => `<li>${esc(b)}</li>`).join("")}</ul></details>
          </div>
          ${modal ? `<p class="catatan"><a href="detail.html?id=${p.id}">Buka halaman produk lengkap</a></p>` : ""}
        </div>
      </div>
      <div class="sub-ulasan">
        <h2>Ulasan Produk</h2>
        <div class="daftar-ulasan">${p.ulasan.length ? p.ulasan.map(kartuUlasan).join("") : "<p>Belum ada ulasan. Jadilah yang pertama ✨</p>"}</div>
        <div class="form-mini">
          <input type="text" class="u-nama" placeholder="Namamu" maxlength="30" aria-label="Nama">
          <select class="u-rating" aria-label="Rating"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select>
          <textarea class="u-teks" rows="2" maxlength="250" placeholder="Ceritakan pengalamanmu" aria-label="Ulasan"></textarea>
          <p class="galat u-galat" role="alert"></p>
          <button type="button" class="btn kecil u-kirim">Kirim Ulasan</button>
        </div>
      </div>`;
    $(".q-min", box).onclick = () => { qty = Math.max(1, qty - 1); $(".q-nilai", box).textContent = qty; };
    $(".q-plus", box).onclick = () => { qty = Math.min(20, qty + 1); $(".q-nilai", box).textContent = qty; };
    $$(".swatch", box).forEach(b => b.onclick = () => {
      wi = +b.dataset.warna;
      $$(".swatch", box).forEach(x => { x.classList.toggle("aktif", x === b); x.setAttribute("aria-pressed", x === b); });
      $(".nama-warna", box).textContent = palet[wi][0];
      $(".g-warna", box).textContent = "";
    });
    $(".t-tambah", box).onclick = () => {
      if (!pastikanWarna()) return;
      if (tambah(p.id, qty, palet[wi][0]) && modal) tutupModal();
    };
    $(".t-beli", box).onclick = () => {
      if (!pastikanWarna()) return;
      if (tambah(p.id, qty, palet[wi][0])) location.href = "checkout.html";
    };
    $(".u-kirim", box).onclick = () => {
      const n = $(".u-nama", box).value.trim(), t = $(".u-teks", box).value.trim();
      if (!n || t.length < 5) { $(".u-galat", box).textContent = "Isi nama dan ulasan (minimal 5 huruf)."; return; }
      const baru = { n, r: +$(".u-rating", box).value, t };
      p.ulasan.push(baru); (ulasanTambahan[p.id] = ulasanTambahan[p.id] || []).push(baru);
      simpan("elora_ulasan_produk", ulasanTambahan); tampil(); toast("Terima kasih atas ulasanmu 💗");
    };
  }
  tampil();
}
function bukaModal(id, minta = false) {
  const dlg = $("#modalProduk"), p = PRODUK.find(x => x.id === id);
  if (!p) return;
  if (!dlg || typeof dlg.showModal !== "function") { location.href = "detail.html?id=" + id; return; }
  renderDetail(p, $("#isiModal"), true, minta);
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0; document.body.style.overflow = "hidden";
}
function tutupModal() { const dlg = $("#modalProduk"); if (dlg && dlg.open) dlg.close(); }
function halamanDetail() {
  const id = +new URLSearchParams(location.search).get("id");
  const p = PRODUK.find(x => x.id === id), box = $("#isiDetail");
  if (!p) { box.innerHTML = `<p class="kosong">Produk tidak ditemukan. <a href="produk.html">Kembali ke produk</a></p>`; return; }
  const palet = PALET[p.palet];
  document.title = `${p.nama} | Elora Scarf`;
  const md = $('meta[name="description"]'); if (md) md.content = `${p.nama} dari Elora Scarf. ${p.desk} Harga ${rp(p.harga)}.`;
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.nama, description: p.desk, category: p.kat, material: p.bahan[0].replace(/^Bahan: /, ""), color: palet.map(c => c[0]).join(", "), brand: { "@type": "Brand", name: "Elora Scarf" }, offers: { "@type": "Offer", priceCurrency: "IDR", price: p.harga, availability: "https://schema.org/InStock" } };
  if (p.ulasan.length) ld.aggregateRating = { "@type": "AggregateRating", ratingValue: rata(p.ulasan).toFixed(1), reviewCount: p.ulasan.length };
  const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
  renderDetail(p, box);
}

/* ===== Halaman: Keranjang ===== */
function halamanKeranjang() {
  const box = $("#isiKeranjangHal");
  renderUlang = () => {
    if (!keranjang.length) { box.innerHTML = `<div class="kosong-k"><p>Keranjangmu masih kosong 🌷</p><p style="margin-top:1rem"><a class="btn" href="produk.html">Mulai Belanja</a></p></div>`; return; }
    const sub = subtotalKeranjang(), dk = hitungDiskon({ voucher: voucherKode }, sub), inf = infoVoucher(sub);
    box.innerHTML = `
      <div class="kartu">${keranjang.map((i, idx) => {
        const p = PRODUK.find(x => x.id === i.id);
        return `<div class="item-k">
          <div class="mini" style="background:${p.warna}">${foto(p)}</div>
          <div><h4><a href="detail.html?id=${p.id}" data-detail="${p.id}">${esc(p.nama)}</a></h4><small>Warna: ${esc(i.warna)}</small><small>${rp(p.harga)}</small>
            <div class="qty" style="margin-top:.3rem"><button type="button" data-min="${idx}" aria-label="Kurangi">−</button><span>${i.qty}</span><button type="button" data-plus="${idx}" aria-label="Tambah">+</button></div></div>
          <button type="button" class="hapus" data-hapus="${idx}" aria-label="Hapus ${esc(p.nama)}">🗑️</button></div>`;
      }).join("")}</div>
      <aside class="kartu">
        <h2>Ringkasan</h2>
        <p class="baris"><span>Subtotal</span><strong>${rp(sub)}</strong></p>
        ${dk ? `<p class="baris" style="color:var(--deep)"><span>Diskon (${esc(voucherKode)})</span><strong>−${rp(dk)}</strong></p>` : ""}
        <p class="baris"><span>Total (belum termasuk ongkir)</span><strong>${rp(sub - dk)}</strong></p>
        <h3>Kode Promo</h3>
        <div class="voucher-baris"><input type="text" id="kodeKeranjang" placeholder="Masukkan kode" value="${esc(voucherKode)}" autocomplete="off"><button type="button" class="btn kecil" id="pakaiKeranjang">Pakai</button></div>
        <p class="info-voucher ${inf.kelas}" id="infoKeranjang" role="status">${esc(inf.teks)}</p>
        <p class="catatan">Ongkir dihitung saat checkout.</p>
        <a class="btn lebar" href="checkout.html" style="margin-top:1rem">Lanjut ke Checkout</a>
      </aside>`;
    $("#pakaiKeranjang").onclick = () => {
      const hasil = pakaiKode($("#kodeKeranjang").value, sub);
      renderUlang();
      const e = $("#infoKeranjang"); e.className = "info-voucher " + hasil.kelas; e.textContent = hasil.teks;
    };
  };
  renderUlang();
}

/* ===== Wilayah bertingkat: API online, lalu isian manual ===== */
const cacheWilayah = {};
let dataLokal;   // undefined = belum dicoba, false = tidak ada, objek = ada
async function muatDataLokal() {
  if (dataLokal !== undefined) return dataLokal;
  dataLokal = false;
  return dataLokal;
}
async function ambilOnline(path) {
  for (const sumber of SUMBER_WILAYAH) {
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const r = await fetch(`${sumber}${path}.json`, { signal: ctrl.signal });
      if (r.ok) return await r.json();
    } catch (e) { /* coba sumber berikutnya */ }
    finally { clearTimeout(timer); }
  }
  return null;
}
async function wilayah(path) {
  if (cacheWilayah[path]) return cacheWilayah[path];
  const lokal = await muatDataLokal();
  const [jenis, id] = path.split("/");
  const dariLokal = lokal && (jenis === "provinces" ? lokal.provinces : lokal[jenis]?.[id]);
  if (dariLokal) return (cacheWilayah[path] = dariLokal.map(([i, n]) => ({ id: i, name: n })));
  const tersimpan = muat("elora_wil_" + path, null);
  if (tersimpan) return (cacheWilayah[path] = tersimpan);
  const online = await ambilOnline(path);
  if (!online) return null;
  const rapi = online.map(x => ({ id: x.id, name: x.name }));
  simpan("elora_wil_" + path, rapi);
  return (cacheWilayah[path] = rapi);
}
function isiSelect(sel, data, terpilih, placeholder) {
  sel.innerHTML = `<option value="">${placeholder}</option>` + data.map(x => `<option value="${x.id}" ${x.id == terpilih ? "selected" : ""}>${esc(judul(x.name))}</option>`).join("");
  sel.disabled = !data.length;
}
function modeManual(d) {
  d.manual = true;
  $("#kolomWilayah").innerHTML = `
    <label>Provinsi <input type="text" id="mProv" value="${esc(d.prov?.nama || "")}" autocomplete="address-level1"></label>
    <label>Kabupaten/Kota <input type="text" id="mKab" value="${esc(d.kab?.nama || "")}" autocomplete="address-level2"></label>
    <label>Kecamatan <input type="text" id="mKec" value="${esc(d.kec?.nama || "")}"></label>`;
  $("#infoWilayah").innerHTML = `Daftar wilayah belum bisa dimuat. Isi manual dulu, atau <button type="button" class="btn-teks" data-aksi="ulangWilayah">coba muat daftar lagi</button>.`;
}
async function pasangWilayah(d) {
  if (d.manual) return modeManual(d);
  const sp = $("#sProv"), sk = $("#sKab"), sc = $("#sKec");
  const pilih = sel => sel.value ? { id: sel.value, nama: sel.selectedOptions[0].textContent } : null;
  sp.onchange = async () => {
    d.prov = pilih(sp); d.kab = d.kec = null;
    isiSelect(sc, [], null, "Pilih kecamatan");
    if (!d.prov) return isiSelect(sk, [], null, "Pilih kabupaten/kota");
    isiSelect(sk, [], null, "Memuat…");
    const data = await wilayah("regencies/" + d.prov.id);
    if (!data) return modeManual(d);
    isiSelect(sk, data, null, "Pilih kabupaten/kota");
  };
  sk.onchange = async () => {
    d.kab = pilih(sk); d.kec = null;
    if (!d.kab) return isiSelect(sc, [], null, "Pilih kecamatan");
    isiSelect(sc, [], null, "Memuat…");
    const data = await wilayah("districts/" + d.kab.id);
    if (!data) return modeManual(d);
    isiSelect(sc, data, null, "Pilih kecamatan");
  };
  sc.onchange = () => { d.kec = pilih(sc); };
  const prov = await wilayah("provinces");
  if (!prov) return modeManual(d);
  isiSelect(sp, prov, d.prov?.id, "Pilih provinsi");
  if (d.prov) { const kab = await wilayah("regencies/" + d.prov.id); if (kab) isiSelect(sk, kab, d.kab?.id, "Pilih kabupaten/kota"); }
  if (d.kab) { const kec = await wilayah("districts/" + d.kab.id); if (kec) isiSelect(sc, kec, d.kec?.id, "Pilih kecamatan"); }
}

/* ===== WhatsApp ===== */
const linkWA = (nomor, teks) => `https://wa.me/${nomor}?text=${encodeURIComponent(teks)}`;
const urlLacak = kode => new URL("lacak.html?kode=" + kode, location.href).href;
const namaItem = i => `${i.nama}${i.warna ? " (" + i.warna + ")" : ""}`;
function pesanKeAdmin(o) {
  return [`*Pesanan Baru - Elora Scarf*`, `Kode: ${o.kode}`, `Nama: ${o.nama}`, `WhatsApp: ${o.hp}`,
    `Alamat: ${o.jalan}, Kec. ${o.kec}, ${o.kab}, ${o.prov}${o.pos ? " " + o.pos : ""}`, ``, `Pesanan:`,
    ...o.item.map(i => `- ${i.qty}x ${namaItem(i)} (${rp(i.harga * i.qty)})`), ``,
    `Subtotal: ${rp(o.sub)}`, o.diskon ? `Diskon (${o.voucher}): -${rp(o.diskon)}` : null, `Ongkir: ${o.ongkir ? rp(o.ongkir) : "Gratis"}`,
    `*Total: ${rp(o.total)}*`, `Pengiriman: ${KURIR[o.kurir]}`, `Pembayaran: ${labelBayar(o)}`].filter(x => x !== null).join("\n");
}
function pesanKonfirmasi(o) {
  return `Halo ${o.nama} 🌷\nPesananmu *${o.kode}* di Elora Scarf sudah kami konfirmasi ✅\nTotal: ${rp(o.total)} (${labelBayar(o)})\nPesanan akan segera dikemas. Lacak pesananmu di:\n${urlLacak(o.kode)}\n\nTerima kasih sudah belanja di Elora Scarf 🎀`;
}
/* Konfirmasi otomatis admin -> buyer: butuh backend/gateway WhatsApp (isi CONFIG.WA_WEBHOOK) */
function kirimKonfirmasiWA(o) {
  if (!CONFIG.WA_WEBHOOK) return;
  fetch(CONFIG.WA_WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target: o.hpWA, message: pesanKonfirmasi(o), kode: o.kode }) }).catch(() => {});
}

/* ===== Halaman: Checkout (semua tombol memakai satu pengendali klik) ===== */
function halamanCheckout() {
  const box = $("#checkoutBody");
  let langkah = 1, hasil = null;
  const d = { nama: "", hp: "", jalan: "", pos: "", prov: null, kab: null, kec: null, manual: false, kurir: "reguler", bayar: "transfer", kanal: "", voucher: voucherKode };
  const sub = () => subtotalKeranjang();
  const jenis = () => d.bayar === "transfer" ? "bank" : "e-wallet";
  const galatBayar = t => { const e = $("#galatBayar"); if (e) e.textContent = t; };

  function renderKurir() {
    const t = tarif(d), harga = { reguler: sub() >= GRATIS_ONGKIR ? "Gratis" : rp(t.reguler), express: rp(t.express) };
    $("#opsiKurir").innerHTML = Object.keys(KURIR).map(k => `<button type="button" class="opsi-btn" data-kurir="${k}" aria-pressed="${d.kurir === k}"><span>🚚 ${KURIR[k]}</span><strong>${harga[k]}</strong></button>`).join("");
  }
  function renderMetode() {
    $("#opsiMetode").innerHTML = Object.entries(METODE).map(([k, m]) => `<button type="button" class="opsi-btn" data-bayar="${k}" aria-pressed="${d.bayar === k}"><span>${m.label}</span></button>`).join("");
    const m = METODE[d.bayar];
    $("#subBayar").innerHTML = m.opsi.length
      ? `<p class="catatan" style="margin:.6rem 0 0">Pilih ${jenis()}:</p><div class="pilihan-bayar">${m.opsi.map(([id, nama]) => `<button type="button" class="pilih-kartu" data-kanal="${id}" aria-pressed="${d.kanal === id}">${nama}</button>`).join("")}</div>`
      : `<p class="catatan">Bayar tunai saat pesanan tiba. COD tersedia untuk wilayah tertentu, admin akan mengonfirmasi lewat WhatsApp.</p>`;
  }
  function renderTotal() {
    const s = sub();
    $("#totalCo").innerHTML = `<p class="baris"><span>Subtotal</span><span>${rp(s)}</span></p>
      ${hitungDiskon(d, s) ? `<p class="baris" style="color:var(--deep)"><span>Diskon (${esc(d.voucher)})</span><span>−${rp(hitungDiskon(d, s))}</span></p>` : ""}
      <p class="baris"><span>Ongkir</span><span>${hitungOngkir(d, s) ? rp(hitungOngkir(d, s)) : "Gratis"}</span></p>
      <p class="baris"><strong>Total</strong><strong>${rp(hitungTotal(d, s))}</strong></p>`;
  }

  function render() {
    $("#stepper").innerHTML = ["Ringkasan", "Alamat", "Pembayaran", "Selesai"].map((t, i) =>
      `<li class="${i + 1 < langkah ? "done" : ""} ${i + 1 === langkah ? "aktif" : ""}"><span>${i + 1 < langkah ? "✓" : i + 1}</span>${t}</li>`).join("");
    if (!keranjang.length && langkah < 4) { box.innerHTML = `<div class="sukses"><div class="besar">🛍️</div><p>Keranjangmu masih kosong.</p><a class="btn" href="produk.html">Belanja Dulu</a></div>`; return; }
    const s = sub();
    if (langkah === 1) {
      d.voucher = voucherKode;
      const dk = hitungDiskon(d, s);
      box.innerHTML = `<h2>Ringkasan Pesanan</h2><div class="ringkas">${keranjang.map(i => { const p = PRODUK.find(x => x.id === i.id); return `<p class="baris"><span>${i.qty}× ${esc(p.nama)} (${esc(i.warna)})</span><span>${rp(p.harga * i.qty)}</span></p>`; }).join("")}
        <hr style="border:0;border-top:1px dashed var(--garis);margin:.6rem 0"><p class="baris"><strong>Subtotal</strong><strong>${rp(s)}</strong></p>
        ${dk ? `<p class="baris" style="color:var(--deep)"><span>Diskon (${esc(voucherKode)})</span><span>−${rp(dk)}</span></p>` : ""}</div>
        <div class="aksi-co"><a class="btn garis" href="keranjang.html">Ubah Keranjang</a><button type="button" class="btn" data-aksi="alamat">Isi Alamat</button></div>`;
    } else if (langkah === 2) {
      box.innerHTML = `<h2>Data Penerima</h2><div class="form-co" id="formAlamat">
        <div class="dua-kolom">
          <label>Nama penerima <input type="text" id="oNama" value="${esc(d.nama)}" autocomplete="name"></label>
          <label>No. WhatsApp <input type="tel" id="oHp" value="${esc(d.hp)}" placeholder="08xxxxxxxxxx" autocomplete="tel"></label>
        </div>
        <div class="tiga-kolom" id="kolomWilayah">
          <label>Provinsi <select id="sProv"><option value="">Memuat…</option></select></label>
          <label>Kabupaten/Kota <select id="sKab" disabled><option value="">Pilih kabupaten/kota</option></select></label>
          <label>Kecamatan <select id="sKec" disabled><option value="">Pilih kecamatan</option></select></label>
        </div>
        <p class="catatan" id="infoWilayah" role="status" style="margin:0"></p>
        <label>Nama jalan, RT/RW, nomor rumah <textarea id="oJalan" rows="2" placeholder="Contoh: Jl. Melati No. 5, RT 02/RW 03">${esc(d.jalan)}</textarea></label>
        <label>Kode pos (opsional) <input type="text" id="oPos" value="${esc(d.pos)}" inputmode="numeric" maxlength="5"></label>
        <p class="galat" id="galatCo" role="alert"></p>
        <div class="aksi-co"><button type="button" class="btn garis" data-aksi="kembali">Kembali</button><button type="button" class="btn" data-aksi="lanjutBayar">Pilih Pembayaran</button></div></div>`;
      pasangWilayah(d);
    } else if (langkah === 3) {
      d.voucher = voucherKode;
      const inf0 = infoVoucher(s);
      box.innerHTML = `<div class="form-co">
        <h2>Pengiriman dan Pembayaran</h2>
        <p class="catatan" style="margin:0">Dikirim ke: ${esc(d.kec.nama)}, ${esc(d.kab.nama)}, ${esc(d.prov.nama)}</p>
        <h3>Pengiriman</h3><div class="grup-opsi" id="opsiKurir"></div>
        <h3>Metode Pembayaran</h3><div class="grup-opsi" id="opsiMetode"></div>
        <div id="subBayar"></div>
        <p class="galat" id="galatBayar" role="alert"></p>
        <h3>Kode Promo</h3>
        <div class="voucher-baris"><input type="text" id="kodeVoucher" placeholder="Masukkan kode" value="${esc(voucherKode)}" autocomplete="off"><button type="button" class="btn kecil" data-aksi="voucher">Pakai</button></div>
        <p class="info-voucher ${inf0.kelas}" id="infoVoucher" role="status">${esc(inf0.teks)}</p>
        <div class="ringkas" id="totalCo"></div>
        <div class="aksi-co"><button type="button" class="btn garis" data-aksi="kembali">Kembali</button><button type="button" class="btn" data-aksi="pesan">Buat Pesanan</button></div></div>`;
      renderKurir(); renderMetode(); renderTotal();
    } else {
      const k = kanalInfo(hasil.bayar, hasil.kanal);
      const instruksi = hasil.bayar === "cod"
        ? `<p>Siapkan uang tunai <strong>${rp(hasil.total)}</strong> saat pesanan tiba.</p>`
        : `<p>Silakan bayar <strong>${rp(hasil.total)}</strong> melalui <strong>${esc(labelBayar(hasil))}</strong>:</p>
           <p class="no-rek">${k ? esc(k[2]) : "-"}</p>
           <p class="catatan" style="margin:0 0 .6rem">a.n. ${esc(ATAS_NAMA)}</p>
           ${k ? `<button type="button" class="btn garis kecil" data-salin-teks="${esc(k[2])}">Salin nomor</button>` : ""}
           <p class="catatan">Setelah membayar, kirim bukti pembayaran ke WhatsApp admin agar pesananmu segera diproses.</p>`;
      box.innerHTML = `<div class="sukses"><div class="besar">💐</div><h2 style="text-align:center">Pesanan berhasil dibuat!</h2>
        <p class="kode">${hasil.kode}</p>
        <p>Terima kasih, ${esc(hasil.nama)}.</p>
        <div class="ringkas instruksi-bayar">${instruksi}</div>
        <p class="catatan">${CONFIG.WA_WEBHOOK ? `Konfirmasi dari admin dikirim otomatis ke WhatsApp ${esc(hasil.hp)}.` : "Jendela WhatsApp admin sudah dibuka. Kirim pesan di sana agar pesananmu segera dikonfirmasi admin."}</p>
        <p style="margin-top:1rem"><a class="btn wa" href="${linkWA(CONFIG.WA_ADMIN, pesanKeAdmin(hasil))}" target="_blank" rel="noopener">Chat Admin via WhatsApp</a>
        <a class="btn" href="lacak.html?kode=${hasil.kode}">Lacak Pesanan</a></p></div>`;
    }
  }
  function validasi() {
    const v = id => $(id).value.trim();
    Object.assign(d, { nama: v("#oNama"), hp: v("#oHp"), jalan: v("#oJalan"), pos: v("#oPos") });
    if (d.manual) { d.prov = { id: "", nama: v("#mProv") }; d.kab = { id: "", nama: v("#mKab") }; d.kec = { id: "", nama: v("#mKec") }; }
    let err = "";
    if (d.nama.length < 3) err = "Nama penerima minimal 3 huruf.";
    else if (!/^(\+62|62|0)8\d{7,11}$/.test(d.hp.replace(/[\s-]/g, ""))) err = "Nomor WhatsApp belum valid (contoh: 081252248624).";
    else if (!d.prov?.nama) err = "Pilih atau isi provinsi dulu ya.";
    else if (!d.kab?.nama) err = "Pilih atau isi kabupaten/kota.";
    else if (!d.kec?.nama) err = "Pilih atau isi kecamatan.";
    else if (d.jalan.length < 8) err = "Isi nama jalan, RT/RW, dan nomor rumah.";
    else if (d.pos && !/^\d{5}$/.test(d.pos)) err = "Kode pos terdiri dari 5 angka.";
    const g = $("#galatCo"); g.textContent = err;
    if (err) { g.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    langkah = 3; render();
  }
  function terapkanVoucher() {
    const inf = pakaiKode($("#kodeVoucher").value, sub());
    d.voucher = voucherKode;
    $("#infoVoucher").className = "info-voucher " + inf.kelas; $("#infoVoucher").textContent = inf.teks;
    renderTotal();
  }
  function pesan() {
    if (METODE[d.bayar].opsi.length && !d.kanal) {
      galatBayar(`Pilih ${jenis()} yang ingin dipakai dulu ya.`);
      $("#subBayar").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    hasil = buatPesanan(d, sub()); langkah = 4; render();
    window.open(linkWA(CONFIG.WA_ADMIN, pesanKeAdmin(hasil)), "_blank", "noopener");
  }
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-aksi],[data-kurir],[data-bayar],[data-kanal]"); if (!b) return;
    const ds = b.dataset;
    if (ds.kurir) { d.kurir = ds.kurir; renderKurir(); renderTotal(); }
    else if (ds.bayar) { d.bayar = ds.bayar; d.kanal = ""; galatBayar(""); renderMetode(); }
    else if (ds.kanal) { d.kanal = ds.kanal; galatBayar(""); renderMetode(); }
    else if (ds.aksi === "alamat") { langkah = 2; render(); }
    else if (ds.aksi === "kembali") { langkah--; render(); }
    else if (ds.aksi === "lanjutBayar") validasi();
    else if (ds.aksi === "voucher") terapkanVoucher();
    else if (ds.aksi === "pesan") pesan();
    else if (ds.aksi === "ulangWilayah") {
      Object.assign(d, { nama: $("#oNama").value.trim(), hp: $("#oHp").value.trim(), jalan: $("#oJalan").value.trim(), pos: $("#oPos").value.trim(), manual: false, prov: null, kab: null, kec: null });
      render();
    }
  });
  render();
}
function buatPesanan(d, sub) {
  const o = {
    kode: "ELR-" + Date.now().toString().slice(-7), waktu: Date.now(), resi: "ELRX" + Math.random().toString(36).slice(2, 9).toUpperCase(),
    nama: d.nama, hp: d.hp, hpWA: hpWA(d.hp), jalan: d.jalan, pos: d.pos, prov: d.prov.nama, kab: d.kab.nama, kec: d.kec.nama,
    kurir: d.kurir, bayar: d.bayar, kanal: d.kanal, voucher: voucherOk(d, sub) ? d.voucher : "",
    item: keranjang.map(i => { const p = PRODUK.find(x => x.id === i.id); return { nama: p.nama, warna: i.warna, qty: i.qty, harga: p.harga }; }),
    sub, diskon: hitungDiskon(d, sub), ongkir: hitungOngkir(d, sub), total: hitungTotal(d, sub)
  };
  pesanan.push(o); simpan("elora_pesanan", pesanan);
  voucherKode = ""; simpan("elora_voucher", "");
  keranjang = []; simpanKeranjang();
  kirimKonfirmasiWA(o);
  return o;
}

/* ===== Halaman: Lacak pesanan ===== */
function halamanLacak() {
  const hasil = $("#hasilLacak"), galat = $("#galatLacak");
  const tahapKe = o => Math.min(TAHAP.length - 1, Math.floor((Date.now() - o.waktu) / (CONFIG.DEMO_MENIT * 60000)));
  let timer;
  function tampil(o) {
    const ke = tahapKe(o);
    hasil.innerHTML = `<div class="kartu" style="margin-top:1.2rem">
      <p class="status-besar">${TAHAP[ke]}</p>
      <p class="catatan">Kode ${o.kode} · Resi ${o.resi} · ${KURIR[o.kurir]}</p>
      <ol class="timeline">${TAHAP.map((t, i) => `<li class="${i <= ke ? "selesai" : ""}">${t}<small>${i <= ke ? waktuStr(o.waktu + i * CONFIG.DEMO_MENIT * 60000) : "Menunggu"}</small></li>`).join("")}</ol>
      <h3>Pesanan</h3>
      ${o.item.map(i => `<p class="baris"><span>${i.qty}× ${esc(namaItem(i))}</span><span>${rp(i.harga * i.qty)}</span></p>`).join("")}
      <p class="baris"><strong>Total</strong><strong>${rp(o.total)}</strong></p>
      <p class="catatan">Dikirim ke ${esc(o.nama)}, ${esc(o.jalan)}, ${esc(o.kec)}, ${esc(o.kab)}, ${esc(o.prov)}</p></div>`;
    clearTimeout(timer); if (ke < TAHAP.length - 1) timer = setTimeout(() => tampil(o), 15000);
  }
  function cari() {
    const kode = $("#lKode").value.trim().toUpperCase(), hp = hpWA($("#lHp").value);
    const o = pesanan.find(x => x.kode === kode && x.hpWA === hp);
    if (!o) { hasil.innerHTML = ""; galat.textContent = "Pesanan tidak ditemukan. Periksa kode dan nomor WhatsApp-mu."; return; }
    galat.textContent = ""; tampil(o);
  }
  const kodeUrl = (new URLSearchParams(location.search).get("kode") || "").toUpperCase();
  $("#lKode").value = kodeUrl;
  const ada = pesanan.find(x => x.kode === kodeUrl);
  if (ada) { $("#lHp").value = ada.hp; cari(); }
  $("#formLacak").onsubmit = e => { e.preventDefault(); cari(); };
}

/* ===== Halaman: Apa Kata Mereka ===== */
function halamanUlasan() {
  let filter = "semua", jenis = "ulasan", bintangPilih = 0;
  const PLACEHOLDER = { ulasan: "Ceritakan pengalaman belanjamu…", saran: "Apa yang bisa kami tambah atau tingkatkan?", kritik: "Apa yang kurang berkesan? Kami siap memperbaikinya." };
  function ringkasan() {
    const n = masukan.length, r = rata(masukan);
    $("#skorToko").textContent = nilaiStr(r); $("#bintangToko").textContent = bintang(r); $("#jumlahToko").textContent = `dari ${n} cerita`;
    $("#distribusi").innerHTML = [5, 4, 3, 2, 1].map(k => {
      const c = masukan.filter(m => Math.round(m.r) === k).length;
      return `<div class="bar-baris"><span>${k}★</span><div class="bar"><i style="width:${n ? c / n * 100 : 0}%"></i></div><span>${c}</span></div>`;
    }).join("");
  }
  function daftar() {
    const l = masukan.filter(m => filter === "semua" || m.jenis === filter).slice().reverse();
    $("#daftarMasukan").innerHTML = l.length ? l.map(kartuMasukan).join("") : `<p class="kosong">Belum ada cerita di kategori ini. Jadilah yang pertama ✨</p>`;
  }
  $("#filterMasukan").onclick = e => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    filter = b.dataset.filter; $$("#filterMasukan .chip").forEach(x => x.classList.toggle("aktif", x === b)); daftar();
  };
  $("#jenisGrup").onclick = e => {
    const b = e.target.closest("[data-jenis]"); if (!b) return;
    jenis = b.dataset.jenis; $$("#jenisGrup .chip").forEach(x => x.classList.toggle("aktif", x === b));
    $("#teksMasukan").placeholder = PLACEHOLDER[jenis];
  };
  $("#pickerBintang").onclick = e => {
    const b = e.target.closest("[data-bintang]"); if (!b) return;
    bintangPilih = +b.dataset.bintang;
    $$("#pickerBintang button").forEach(x => x.classList.toggle("nyala", +x.dataset.bintang <= bintangPilih));
    $("#galatMasukan").textContent = "";
  };
  $("#teksMasukan").oninput = e => { $("#hitungKar").textContent = `${e.target.value.length}/250`; };
  $("#kirimMasukan").onclick = () => {
    const n = $("#namaMasukan").value.trim(), t = $("#teksMasukan").value.trim(), g = $("#galatMasukan");
    if (!bintangPilih) { g.textContent = "Pilih jumlah bintang dulu ya."; return; }
    if (n.length < 2) { g.textContent = "Isi namamu dulu ya."; return; }
    if (t.length < 10) { g.textContent = "Ceritamu minimal 10 huruf ya."; return; }
    masukan.push({ n, r: bintangPilih, jenis, t, tgl: new Date().toISOString().slice(0, 10) });
    simpan("elora_masukan", masukan);
    g.textContent = ""; $("#namaTerima").textContent = n;
    $("#formMasukan").hidden = true; $("#terimaKasih").hidden = false;
    ringkasan(); daftar(); toast("Terima kasih atas masukanmu 💗");
  };
  $("#tulisLagi").onclick = () => {
    bintangPilih = 0; $("#namaMasukan").value = ""; $("#teksMasukan").value = ""; $("#hitungKar").textContent = "0/250";
    $$("#pickerBintang button").forEach(x => x.classList.remove("nyala"));
    $("#formMasukan").hidden = false; $("#terimaKasih").hidden = true;
  };
  ringkasan(); daftar();
}

/* ===== Halaman: Kontak (peta otomatis dari CONFIG.ALAMAT) ===== */
function halamanKontak() {
  const q = encodeURIComponent(CONFIG.ALAMAT);
  $("#petaToko").src = `https://www.google.com/maps?q=${q}&output=embed`;
  $("#linkMaps").href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  $("#alamatTeks").textContent = CONFIG.ALAMAT;
  $("#chatCS").href = linkWA(CONFIG.WA_ADMIN, "Halo Elora Scarf, saya ingin bertanya.");
}

/* ===== Event global ===== */
document.addEventListener("click", e => {
  const det = e.target.closest("[data-detail]");
  if (det && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) {
    e.preventDefault();
    try { bukaModal(+det.dataset.detail); } catch (err) { location.href = det.href || ("detail.html?id=" + det.dataset.detail); }
    return;
  }
  if (e.target.closest("[data-tutup]")) { tutupModal(); return; }
  const t = e.target.closest("[data-tambah],[data-salin],[data-salin-teks],[data-plus],[data-min],[data-hapus]"); if (!t) return;
  const d = t.dataset;
  if ("tambah" in d) bukaModal(+d.tambah, true);
  else if ("salinTeks" in d) { navigator.clipboard?.writeText(d.salinTeks).catch(() => {}); toast("Nomor disalin 📋"); }
  else if ("salin" in d) {
    navigator.clipboard?.writeText(d.salin).catch(() => {});
    const inf = pakaiKode(d.salin, subtotalKeranjang());
    const v = VOUCHER.find(x => x.kode === voucherKode);
    toast(inf.kelas === "ok" ? `Kode ${d.salin} dipakai, diskon aktif 🎀` : `Kode ${d.salin} tersimpan. Diskon aktif saat belanja min. ${rp(v ? v.min : 0)} 🎀`);
    renderUlang();
  }
  else if ("plus" in d) ubahQty(+d.plus, 1);
  else if ("min" in d) ubahQty(+d.min, -1);
  else if ("hapus" in d) { keranjang.splice(+d.hapus, 1); simpanKeranjang(); }
});

/* ===== Mulai ===== */
pasangLayout();
perbaruiLencana();
$$("img[data-fallback]").forEach(img => {
  const ganti = () => img.replaceWith(document.createTextNode(img.dataset.fallback));
  img.addEventListener("error", ganti);
  if (img.complete && img.naturalWidth === 0) ganti();
});
const HALAMAN = { beranda: halamanBeranda, produk: halamanProduk, detail: halamanDetail, keranjang: halamanKeranjang,
  checkout: halamanCheckout, lacak: halamanLacak, ulasan: halamanUlasan, kontak: halamanKontak };
try { (HALAMAN[document.body.dataset.halaman] || (() => {}))(); }
catch (err) {
  console.error(err);
  const m = $("#isi");
  if (m) m.insertAdjacentHTML("afterbegin", `<p class="galat" role="alert">Terjadi kesalahan saat memuat halaman. Muat ulang dengan Ctrl + Shift + R. Detail: ${esc(err.message)}</p>`);
}