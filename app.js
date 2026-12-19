// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let kaydedilenler = listeyiOku();
let veriHazir = false;

function listeyiOku() {
  try {
    const ham = localStorage.getItem(ANAHTAR);
    const liste = JSON.parse(ham ?? "[]");
    return Array.isArray(liste) ? [...new Set(liste.filter(Number.isInteger))] : [];
  } catch {
    return [];
  }
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = "Başvuracaklarım: " + kaydedilenler.length;
}

function dugmeyiGuncelle(dugme, id) {
  const kayitli = kaydedilenler.includes(id);
  dugme.textContent = kayitli ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", String(kayitli));
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.className = "firma";
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.className = "bilgi";
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugmeyiGuncelle(dugme, ilan.id);

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suz() {
  if (!veriHazir) return;
  const alan = $("#alan").value;
  const sorgu = $("#arama").value.trim().toLocaleLowerCase("tr-TR");
  const suzulmus = ilanlar.filter((ilan) => {
    const alanUygun = !alan || ilan.alan === alan;
    const metinUygun = !sorgu ||
      ilan.pozisyon.toLocaleLowerCase("tr-TR").includes(sorgu) ||
      ilan.firma.toLocaleLowerCase("tr-TR").includes(sorgu);
    return alanUygun && metinUygun;
  });
  ciz(suzulmus);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;
  const id = Number(dugme.closest("li").dataset.id);
  const yeniListe = kaydedilenler.includes(id)
    ? kaydedilenler.filter((kayit) => kayit !== id)
    : [...kaydedilenler, id];
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
    kaydedilenler = yeniListe;
    dugmeyiGuncelle(dugme, id);
    sayaciGuncelle();
  } catch {
    durum("hata", "Liste kaydedilemedi.");
  }
});

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor...");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    ilanlar = await yanit.json();
    veriHazir = true;
    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
