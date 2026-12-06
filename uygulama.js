const KARE = 20;
const SATIR = 25;
const SUTUN = 41;
const tuval = document.getElementById('tuval');
const cizim = tuval.getContext('2d');
const sonuc = document.getElementById('sonuc');
const algoritmaKutusu = document.getElementById('algoritmaKutusu');
const camurKutusu = document.getElementById('camurKutusu');
const camurIpucu = camurKutusu.innerHTML;
const baslangic = [12, 5];
const hedef = [12, 35];
const tablo = document.getElementById('tablo');
let sonSonuc = null;
let zamanlayici = null;
let gezilen = [];
let yolListesi = [];
let hiz = 8;

const aciklamalar = {
  bfs: '<h3>BFS (genişlik öncelikli arama)</h3>' +
    '<p><b>Seçim:</b> en önce sıraya giren kare (kuyruk).</p>' +
    '<p><b>Çalışması:</b> suya atılan taşın halkaları gibi her yöne eşit yayılır.</p>' +
    '<p><b>Sonuç:</b> en az adımlı yolu bulur. Çamuru dikkate almaz.</p>',
  dfs: '<h3>DFS (derinlik öncelikli arama)</h3>' +
    '<p><b>Seçim:</b> en son eklenen kare (yığın).</p>' +
    '<p><b>Çalışması:</b> bir yöne sonuna kadar gider, tıkanınca geri döner.</p>' +
    '<p><b>Sonuç:</b> bir yol bulur ama çok dolambaçlı olabilir.</p>',
  acgozlu: '<h3>Açgözlü arama</h3>' +
    '<p><b>Seçim:</b> hedefe en yakın görünen kare (h).</p>' +
    '<p><b>Çalışması:</b> pusulaya bakar gibi dosdoğru hedefe yürür.</p>' +
    '<p><b>Sonuç:</b> az kareye bakar ama uzun ya da pahalı yola sapabilir.</p>',
  astar: '<h3>A* (A yıldız)</h3>' +
    '<p><b>Seçim:</b> harcanan maliyet + tahmini kalan (g + h) en küçük kare.</p>' +
    '<p><b>Çalışması:</b> hem yürüdüğü yolu hem hedefin yönünü hesaba katar.</p>' +
    '<p><b>Sonuç:</b> en ucuz yolu bulur, genelde Dijkstra algoritmasından az kareye bakar.</p>',
  dijkstra: '<h3>Dijkstra</h3>' +
    '<p><b>Seçim:</b> başlangıçtan en az maliyetle ulaşılan kare (g).</p>' +
    '<p><b>Çalışması:</b> hep en ucuza ulaşabildiği yerden devam eder.</p>' +
    '<p><b>Sonuç:</b> en ucuz yolu bulur ama hedefin yönünü bilmediği için çok kare gezer.</p>',
};

const camurAciklamasi = '<h3>Çamur ne işe yarar?</h3>' +
  '<p>Gerçek hayatta her yol aynı değildir; çamurdan geçmek zordur.</p>' +
  '<p>Normal karenin maliyeti <b>1</b>, çamurun maliyeti <b>5</b>.</p>' +
  '<p>Böylece en kısa yol ile en ucuz yol ayrılır.</p>' +
  '<p>Çamuru yalnız <b>A*</b> ve <b>Dijkstra</b> dikkate alır.</p>';

const duvar = [];
const camur = [];
const goruldu = [];
const onceki = [];
const mesafe = [];
const yol = [];
for (let y = 0; y < SATIR; y++) {
  duvar.push([]);
  camur.push([]);
  goruldu.push([]);
  onceki.push([]);
  mesafe.push([]);
  yol.push([]);
  for (let x = 0; x < SUTUN; x++) {
    duvar[y].push(false);
    camur[y].push(false);
    goruldu[y].push(false);
    onceki[y].push(null);
    mesafe[y].push(null);
    yol[y].push(false);
  }
}

function ciz() {
  cizim.fillStyle = 'lightgray';
  cizim.fillRect(0, 0, SUTUN * KARE, SATIR * KARE);

  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      if (duvar[y][x]) {
        cizim.fillStyle = 'black';
      } else if (yol[y][x] && camur[y][x]) {
        cizim.fillStyle = 'darkorange';
      } else if (yol[y][x]) {
        cizim.fillStyle = 'gold';
      } else if (goruldu[y][x] && camur[y][x]) {
        cizim.fillStyle = 'cadetblue';
      } else if (goruldu[y][x]) {
        cizim.fillStyle = 'lightblue';
      } else if (camur[y][x]) {
        cizim.fillStyle = 'peru';
      } else {
        cizim.fillStyle = 'white';
      }
      cizim.fillRect(x * KARE, y * KARE, KARE - 1, KARE - 1);
    }
  }

  cizim.fillStyle = 'green';
  cizim.fillRect(baslangic[1] * KARE, baslangic[0] * KARE, KARE - 1, KARE - 1);

  cizim.fillStyle = 'red';
  cizim.fillRect(hedef[1] * KARE, hedef[0] * KARE, KARE - 1, KARE - 1);
}

function uclariTemizle() {
  duvar[baslangic[0]][baslangic[1]] = false;
  duvar[hedef[0]][hedef[1]] = false;
  camur[baslangic[0]][baslangic[1]] = false;
  camur[hedef[0]][hedef[1]] = false;
}

function aramayiTemizle() {
  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      goruldu[y][x] = false;
      onceki[y][x] = null;
      mesafe[y][x] = null;
      yol[y][x] = false;
    }
  }
  sonuc.textContent = '';
  tablo.innerHTML = '';
  clearInterval(zamanlayici);
  gezilen = [];
  yolListesi = [];
}

function maliyet(y, x) {
  if (camur[y][x]) {
    return 5;
  }
  return 1;
}

function komsulariBul(y, x) {
  const adaylar = [[y, x + 1], [y, x - 1], [y + 1, x], [y - 1, x]];
  const uygun = [];
  for (let i = 0; i < adaylar.length; i++) {
    const ky = adaylar[i][0];
    const kx = adaylar[i][1];
    if (ky >= 0 && ky < SATIR && kx >= 0 && kx < SUTUN) {
      if (!duvar[ky][kx] && !goruldu[ky][kx]) {
        uygun.push([ky, kx]);
      }
    }
  }
  return uygun;
}

function bfs() {
  algoritmaKutusu.innerHTML = aciklamalar.bfs;
  aramayiTemizle();
  const kuyruk = [baslangic];
  goruldu[baslangic[0]][baslangic[1]] = true;
  gezilen.push([baslangic[0], baslangic[1]]);
  let bakilan = 0;

  for (let sira = 0; sira < kuyruk.length; sira++) {
    const y = kuyruk[sira][0];
    const x = kuyruk[sira][1];
    bakilan++;

    if (y === hedef[0] && x === hedef[1]) {
      break;
    }

    const komsular = komsulariBul(y, x);
    for (let i = 0; i < komsular.length; i++) {
      const ky = komsular[i][0];
      const kx = komsular[i][1];
      goruldu[ky][kx] = true;
      gezilen.push([ky, kx]);
      onceki[ky][kx] = [y, x];
      kuyruk.push([ky, kx]);
    }
  }
  yoluBul(bakilan);
  canlandir();
}

function dfs() {
  algoritmaKutusu.innerHTML = aciklamalar.dfs;
  aramayiTemizle();
  const yigin = [baslangic];
  let bakilan = 0;

  while (yigin.length > 0) {
    const kare = yigin.pop();
    const y = kare[0];
    const x = kare[1];

    if (goruldu[y][x]) {
      continue;
    }
    goruldu[y][x] = true;
    gezilen.push([y, x]);
    bakilan++;

    if (y === hedef[0] && x === hedef[1]) {
      break;
    }

    const komsular = komsulariBul(y, x);
    for (let i = 0; i < komsular.length; i++) {
      const ky = komsular[i][0];
      const kx = komsular[i][1];
      onceki[ky][kx] = [y, x];
      yigin.push([ky, kx]);
    }
  }
  yoluBul(bakilan);
  canlandir();
}

function tahmin(y, x) {
  return Math.abs(y - hedef[0]) + Math.abs(x - hedef[1]);
}

function enIyiSira(liste, yontem) {
  let en = 0;
  let enPuan = Infinity;
  let enTahmin = Infinity;

  for (let i = 0; i < liste.length; i++) {
    const y = liste[i][0];
    const x = liste[i][1];
    let h = tahmin(y, x);
    if (yontem === 'dijkstra') {
      h = 0;
    }

    let puan = h;
    if (yontem === 'astar' || yontem === 'dijkstra') {
      puan = mesafe[y][x] + h;
    }

    if (puan < enPuan || (puan === enPuan && h < enTahmin)) {
      en = i;
      enPuan = puan;
      enTahmin = h;
    }
  }
  return en;
}

function akilliAra(yontem) {
  algoritmaKutusu.innerHTML = aciklamalar[yontem];
  aramayiTemizle();
  const liste = [baslangic];
  mesafe[baslangic[0]][baslangic[1]] = 0;
  let bakilan = 0;

  while (liste.length > 0) {
    const sira = enIyiSira(liste, yontem);
    const kare = liste.splice(sira, 1)[0];
    const y = kare[0];
    const x = kare[1];

    if (goruldu[y][x]) {
      continue;
    }
    goruldu[y][x] = true;
    gezilen.push([y, x]);
    bakilan++;

    if (y === hedef[0] && x === hedef[1]) {
      break;
    }

    const komsular = komsulariBul(y, x);
    for (let i = 0; i < komsular.length; i++) {
      const ky = komsular[i][0];
      const kx = komsular[i][1];
      const yeniMesafe = mesafe[y][x] + maliyet(ky, kx);

      if (mesafe[ky][kx] === null || yeniMesafe < mesafe[ky][kx]) {
        mesafe[ky][kx] = yeniMesafe;
        onceki[ky][kx] = [y, x];
        liste.push([ky, kx]);
      }
    }
  }
  yoluBul(bakilan);
  canlandir();
}

function yoluBul(bakilan) {
  let kare = onceki[hedef[0]][hedef[1]];
  let adim = 0;
  let toplam = 0;
  let gidilen = hedef;

  while (kare !== null) {
    toplam = toplam + maliyet(gidilen[0], gidilen[1]);
    gidilen = kare;

    const y = kare[0];
    const x = kare[1];
    yol[y][x] = true;
    yolListesi.push([y, x]);
    adim++;
    kare = onceki[y][x];
  }

  sonSonuc = { adim: adim, toplam: toplam, bakilan: bakilan };

  if (adim === 0) {
    sonuc.textContent = 'Yol bulunamadı. Bakılan kare: ' + bakilan + '.';
  } else {
    sonuc.textContent = 'Yol: ' + adim + ' adım, maliyet: ' + toplam + ', bakılan kare: ' + bakilan + '.';
  }
}

tuval.addEventListener('click', function (olay) {
  const x = Math.floor(olay.offsetX / KARE);
  const y = Math.floor(olay.offsetY / KARE);
  if (duvar[y][x]) {
    duvar[y][x] = false;
    camur[y][x] = true;
    camurKutusu.innerHTML = camurAciklamasi;
  } else if (camur[y][x]) {
    camur[y][x] = false;
  } else {
    duvar[y][x] = true;
  }
  uclariTemizle();
  aramayiTemizle();
  ciz();
});

document.getElementById('rastgele').addEventListener('click', function () {
  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      duvar[y][x] = Math.random() < 0.3;
      camur[y][x] = false;
    }
  }
  uclariTemizle();
  camurKutusu.innerHTML = camurIpucu;
  aramayiTemizle();
  ciz();
});

document.getElementById('gol').addEventListener('click', function () {
  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      duvar[y][x] = false;
      camur[y][x] = y >= 5 && y <= 19 && x >= 15 && x <= 25;
    }
  }
  uclariTemizle();
  camurKutusu.innerHTML = camurAciklamasi;
  aramayiTemizle();
  ciz();
});

function labirentUret() {
  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      duvar[y][x] = true;
      camur[y][x] = false;
    }
  }

  const acilanlar = [[1, 1]];
  const yigin = [[1, 1]];
  duvar[1][1] = false;
  const yonler = [[0, 2], [0, -2], [2, 0], [-2, 0]];

  while (yigin.length > 0) {
    const kare = yigin[yigin.length - 1];
    const y = kare[0];
    const x = kare[1];

    const adaylar = [];
    for (let i = 0; i < yonler.length; i++) {
      const ky = y + yonler[i][0];
      const kx = x + yonler[i][1];
      if (ky >= 1 && ky < SATIR - 1 && kx >= 1 && kx < SUTUN - 1 && duvar[ky][kx]) {
        adaylar.push([ky, kx]);
      }
    }

    if (adaylar.length === 0) {
      yigin.pop();
    } else {
      const secilen = adaylar[Math.floor(Math.random() * adaylar.length)];
      duvar[(y + secilen[0]) / 2][(x + secilen[1]) / 2] = false;
      duvar[secilen[0]][secilen[1]] = false;
      acilanlar.push([(y + secilen[0]) / 2, (x + secilen[1]) / 2]);
      acilanlar.push([secilen[0], secilen[1]]);
      yigin.push(secilen);
    }
  }
  return acilanlar;
}

function labirentiCanlandir(acilanlar) {
  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      duvar[y][x] = true;
    }
  }
  ciz();

  let sayac = 0;

  zamanlayici = setInterval(function () {
    for (let adim = 0; adim < hiz; adim++) {
      if (sayac < acilanlar.length) {
        duvar[acilanlar[sayac][0]][acilanlar[sayac][1]] = false;
        sayac++;
      }
    }
    ciz();

    if (sayac >= acilanlar.length) {
      clearInterval(zamanlayici);
    }
  }, 20);
}

document.getElementById('labirent').addEventListener('click', function () {
  const acilanlar = labirentUret();
  baslangic[0] = 1;
  baslangic[1] = 1;
  hedef[0] = SATIR - 2;
  hedef[1] = SUTUN - 2;
  camurKutusu.innerHTML = camurIpucu;
  aramayiTemizle();
  labirentiCanlandir(acilanlar);
});

document.getElementById('dijkstra').addEventListener('click', function () {
  akilliAra('dijkstra');
});

document.getElementById('coz').addEventListener('click', bfs);
document.getElementById('dfs').addEventListener('click', dfs);
document.getElementById('acgozlu').addEventListener('click', function () {
  akilliAra('acgozlu');
});
document.getElementById('astar').addEventListener('click', function () {
  akilliAra('astar');
});

let tutulan = null;

tuval.addEventListener('mousedown', function (olay) {
  const x = Math.floor(olay.offsetX / KARE);
  const y = Math.floor(olay.offsetY / KARE);
  olay.preventDefault();
  if (y === baslangic[0] && x === baslangic[1]) {
    tutulan = baslangic;
  } else if (y === hedef[0] && x === hedef[1]) {
    tutulan = hedef;
  }
});

tuval.addEventListener('mousemove', function (olay) {
  if (tutulan === null) {
    return;
  }
  const x = Math.floor(olay.offsetX / KARE);
  const y = Math.floor(olay.offsetY / KARE);
  if (y < 0 || y >= SATIR || x < 0 || x >= SUTUN) {
    return;
  }

  let diger = hedef;
  if (tutulan === hedef) {
    diger = baslangic;
  }
  if (y === diger[0] && x === diger[1]) {
    return;
  }

  tutulan[0] = y;
  tutulan[1] = x;
  aramayiTemizle();
  ciz();
});

window.addEventListener('mouseup', function () {
  if (tutulan === null) {
    return;
  }
  tutulan = null;
  uclariTemizle();
  ciz();
});

function tabloSatiri(ad) {
  let adim = sonSonuc.adim;
  let toplam = sonSonuc.toplam;
  if (adim === 0) {
    adim = 'yol yok';
    toplam = '-';
  }
  return '<tr><td>' + ad + '</td><td>' + adim + '</td><td>' + toplam + '</td><td>' + sonSonuc.bakilan + '</td></tr>';
}

function karsilastir() {
  let satirlar = '<tr><th>Algoritma</th><th>Adım</th><th>Maliyet</th><th>Bakılan kare</th></tr>';

  bfs();
  satirlar = satirlar + tabloSatiri('BFS');
  dfs();
  satirlar = satirlar + tabloSatiri('DFS');
  akilliAra('acgozlu');
  satirlar = satirlar + tabloSatiri('Açgözlü');
  akilliAra('astar');
  satirlar = satirlar + tabloSatiri('A*');
  akilliAra('dijkstra');
  satirlar = satirlar + tabloSatiri('Dijkstra');

  aramayiTemizle();
  ciz();
  algoritmaKutusu.innerHTML = '<h3>Karşılaştırma</h3>' +
    '<p><b>Adım:</b> bulunan yolun uzunluğu.</p>' +
    '<p><b>Maliyet:</b> yolun toplam maliyeti; küçük olan daha ucuz.</p>' +
    '<p><b>Bakılan kare:</b> aramanın yaptığı iş; küçük olan daha az yorulmuş.</p>';
  tablo.innerHTML = '<table>' + satirlar + '</table>';
}

document.getElementById('karsilastir').addEventListener('click', karsilastir);

function canlandir() {
  clearInterval(zamanlayici);
  const yazi = sonuc.textContent;
  const gorulenler = gezilen;
  const yolu = yolListesi;

  for (let i = 0; i < gorulenler.length; i++) {
    goruldu[gorulenler[i][0]][gorulenler[i][1]] = false;
  }
  for (let i = 0; i < yolu.length; i++) {
    yol[yolu[i][0]][yolu[i][1]] = false;
  }
  sonuc.textContent = '';
  ciz();

  let gorulenSayac = 0;
  let yolSayac = yolu.length - 1;

  zamanlayici = setInterval(function () {
    for (let adim = 0; adim < hiz; adim++) {
      if (gorulenSayac < gorulenler.length) {
        goruldu[gorulenler[gorulenSayac][0]][gorulenler[gorulenSayac][1]] = true;
        gorulenSayac++;
      } else if (yolSayac >= 0) {
        yol[yolu[yolSayac][0]][yolu[yolSayac][1]] = true;
        yolSayac--;
      }
    }
    ciz();

    if (gorulenSayac >= gorulenler.length && yolSayac < 0) {
      clearInterval(zamanlayici);
      sonuc.textContent = yazi;
    }
  }, 20);
}

const hizCubugu = document.getElementById('hizCubugu');
const hizYazisi = document.getElementById('hizYazisi');

function hiziAyarla() {
  hiz = Number(hizCubugu.value);
  hizYazisi.textContent = hiz;
}

hizCubugu.addEventListener('input', hiziAyarla);
hiziAyarla();

ciz();