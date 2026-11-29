const KARE = 20;
const SATIR = 25;
const SUTUN = 41;
const tuval = document.getElementById('tuval');
const cizim = tuval.getContext('2d');
const sonuc = document.getElementById('sonuc');
const algoritmaKutusu = document.getElementById('algoritmaKutusu');
const camurKutusu = document.getElementById('camurKutusu');
const camurIpucu = camurKutusu.innerHTML;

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
  cizim.fillRect(5 * KARE, 12 * KARE, KARE - 1, KARE - 1);

  cizim.fillStyle = 'red';
  cizim.fillRect(35 * KARE, 12 * KARE, KARE - 1, KARE - 1);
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
  const kuyruk = [[12, 5]];
  goruldu[12][5] = true;
  let bakilan = 0;

  for (let sira = 0; sira < kuyruk.length; sira++) {
    const y = kuyruk[sira][0];
    const x = kuyruk[sira][1];
    bakilan++;

    if (y === 12 && x === 35) {
      break;
    }

    const komsular = komsulariBul(y, x);
    for (let i = 0; i < komsular.length; i++) {
      const ky = komsular[i][0];
      const kx = komsular[i][1];
      goruldu[ky][kx] = true;
      onceki[ky][kx] = [y, x];
      kuyruk.push([ky, kx]);
    }
  }
  yoluBul(bakilan);
  ciz();
}

function dfs() {
  algoritmaKutusu.innerHTML = aciklamalar.dfs;
  aramayiTemizle();
  const yigin = [[12, 5]];
  let bakilan = 0;

  while (yigin.length > 0) {
    const kare = yigin.pop();
    const y = kare[0];
    const x = kare[1];

    if (goruldu[y][x]) {
      continue;
    }
    goruldu[y][x] = true;
    bakilan++;

    if (y === 12 && x === 35) {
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
  ciz();
}

function tahmin(y, x) {
  return Math.abs(y - 12) + Math.abs(x - 35);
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
  const liste = [[12, 5]];
  mesafe[12][5] = 0;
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
    bakilan++;

    if (y === 12 && x === 35) {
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
  ciz();
}

function yoluBul(bakilan) {
  let kare = onceki[12][35];
  let adim = 0;
  let toplam = 0;
  let gidilen = [12, 35];

  while (kare !== null) {
    toplam = toplam + maliyet(gidilen[0], gidilen[1]);
    gidilen = kare;

    const y = kare[0];
    const x = kare[1];
    yol[y][x] = true;
    adim++;
    kare = onceki[y][x];
  }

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
  duvar[12][5] = false;
  duvar[12][35] = false;
  camur[12][5] = false;
  camur[12][35] = false;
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
  duvar[12][5] = false;
  duvar[12][35] = false;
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
  camurKutusu.innerHTML = camurAciklamasi;
  aramayiTemizle();
  ciz();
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

ciz();