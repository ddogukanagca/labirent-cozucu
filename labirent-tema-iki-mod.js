// Mürekkep teması, iki mod: uygulama.js'deki ciz() ile aynı çizim, yalnız renkler farklı.
// uygulama.js'ye dokunulmaz; bu dosya ondan sonra yüklenir.
// Eşleme: lightgray -> izgara, black -> duvar, white -> bos, lightblue -> goruldu,
// gold -> yol, peru -> camur, cadetblue -> gorulduCamur, darkorange -> yolCamur, red -> hedef.
const PALETLER = {
  koyu: { // kayıt1
    izgara: '#2B2F3B',
    duvar: '#181A21',
    bos: '#3A3F50',
    goruldu: '#57547E',
    yol: '#6BA892',
    camur: '#6B5949',
    gorulduCamur: '#5C506C',
    yolCamur: '#A8855C',
    hedef: '#B87878',
  },
  acik: { // kayıt2
    izgara: '#D9D8E2',
    duvar: '#6E7286',
    bos: '#F1F0F5',
    goruldu: '#CCC5EC',
    yol: '#8CC5AE',
    camur: '#D2BCA4',
    gorulduCamur: '#BDB0D2',
    yolCamur: '#D9B07E',
    hedef: '#E3A3A3',
  },
};

// İlk açılışta: daha önce seçilen mod, yoksa bilgisayarın ayarı
let mod = localStorage.getItem('labirentMod');
if (mod !== 'koyu' && mod !== 'acik') {
  mod = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'koyu' : 'acik';
}
let RENKLER = PALETLER[mod];

const modDugmesi = document.createElement('button');
modDugmesi.id = 'modDugmesi';
document.body.appendChild(modDugmesi);

function moduUygula() {
  RENKLER = PALETLER[mod];
  document.body.dataset.mod = mod;
  modDugmesi.textContent = mod === 'koyu' ? '☀ Aydınlık mod' : '☾ Karanlık mod';
  ciz();
}

modDugmesi.addEventListener('click', function () {
  mod = mod === 'koyu' ? 'acik' : 'koyu';
  localStorage.setItem('labirentMod', mod);
  moduUygula();
});

let morpikAdim = 0; // bacakları sırayla açıp kapamak için

// Morpik nerede? Yol başlangıçtan hedefe doğru çizilir; Morpik çizilen yolun ucunda durur.
function morpikKaresi() {
  if (yolListesi.length === 0) return { kare: baslangic, ilerliyor: false };
  // yolListesi hedefin yanından başlangıca doğru sıralı; çizim sondan başa doğru ilerler
  let uc = -1;
  for (let i = yolListesi.length - 1; i >= 0; i--) {
    const [y, x] = yolListesi[i];
    if (!yol[y][x]) break;
    uc = i;
  }
  if (uc === -1) return { kare: baslangic, ilerliyor: false };
  if (uc === 0) return { kare: hedef, ilerliyor: false }; // yol bitti: hedefe vardı
  return { kare: yolListesi[uc], ilerliyor: true };
}

function ciz() {
  cizim.fillStyle = RENKLER.izgara;
  cizim.fillRect(0, 0, SUTUN * KARE, SATIR * KARE);

  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      if (duvar[y][x]) {
        cizim.fillStyle = RENKLER.duvar;
      } else if (yol[y][x] && camur[y][x]) {
        cizim.fillStyle = RENKLER.yolCamur;
      } else if (yol[y][x]) {
        cizim.fillStyle = RENKLER.yol;
      } else if (goruldu[y][x] && camur[y][x]) {
        cizim.fillStyle = RENKLER.gorulduCamur;
      } else if (goruldu[y][x]) {
        cizim.fillStyle = RENKLER.goruldu;
      } else if (camur[y][x]) {
        cizim.fillStyle = RENKLER.camur;
      } else {
        cizim.fillStyle = RENKLER.bos;
      }
      cizim.fillRect(x * KARE, y * KARE, KARE - 1, KARE - 1);
    }
  }

  // Hedef: kırmızı kare yerine yumuşak mercan kare
  cizim.fillStyle = RENKLER.hedef;
  cizim.fillRect(hedef[1] * KARE, hedef[0] * KARE, KARE - 1, KARE - 1);

  // Başlangıç: yeşil kare yerine Morpik; yol çizilirken yolun ucunda ilerler
  const durum = morpikKaresi();
  const kare = durum.kare;
  if (kare === baslangic) {
    cizim.fillStyle = RENKLER.bos;
    cizim.fillRect(baslangic[1] * KARE, baslangic[0] * KARE, KARE - 1, KARE - 1);
  }
  if (durum.ilerliyor) morpikAdim++;
  const olcek = 1.1; // 16x13 piksel -> yaklaşık 18x14, 19 piksellik karenin ortasına
  const ox = (KARE - 1 - 16 * olcek) / 2;
  const oy = (KARE - 1 - 13 * olcek) / 2;
  Morpik.tuvaleCiz(cizim, kare[1] * KARE + ox, kare[0] * KARE + oy, olcek, durum.ilerliyor && morpikAdim % 2 === 1);
}

Morpik.ekle(document.querySelector('h1'), 2.5);
document.querySelector('h1').prepend(document.querySelector('h1 svg'));
moduUygula();
