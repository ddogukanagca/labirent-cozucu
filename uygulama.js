const KARE = 20;
const SATIR = 25;
const SUTUN = 41;
const tuval = document.getElementById('tuval');
const cizim = tuval.getContext('2d');
const sonuc = document.getElementById('sonuc');

const duvar = [];
const goruldu = [];
const onceki = [];
const yol = [];
for (let y = 0; y < SATIR; y++) {
  duvar.push([]);
  goruldu.push([]);
  onceki.push([]);
  yol.push([]);
  for (let x = 0; x < SUTUN; x++) {
    duvar[y].push(false);
    goruldu[y].push(false);
    onceki[y].push(null);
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
      } else if (yol[y][x]) {
        cizim.fillStyle = 'gold';
      } else if (goruldu[y][x]) {
        cizim.fillStyle = 'lightblue';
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
      yol[y][x] = false;
    }
  }
  sonuc.textContent = '';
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
  aramayiTemizle();
  const kuyruk = [[12, 5]];
  goruldu[12][5] = true;

  for (let sira = 0; sira < kuyruk.length; sira++) {
    const y = kuyruk[sira][0];
    const x = kuyruk[sira][1];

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
  yoluBul();
  ciz();
}

function dfs() {
  aramayiTemizle();
  const yigin = [[12, 5]];

  while (yigin.length > 0) {
    const kare = yigin.pop();
    const y = kare[0];
    const x = kare[1];

    if (goruldu[y][x]) {
      continue;
    }
    goruldu[y][x] = true;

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
  yoluBul();
  ciz();
}

function yoluBul() {
  let kare = onceki[12][35];
  let adim = 0;

  while (kare !== null) {
    const y = kare[0];
    const x = kare[1];
    yol[y][x] = true;
    adim++;
    kare = onceki[y][x];
  }

  if (adim === 0) {
    sonuc.textContent = 'Yol bulunamadı.';
  } else {
    sonuc.textContent = 'Yol: ' + adim + ' adım.';
  }
}

tuval.addEventListener('click', function (olay) {
  const x = Math.floor(olay.offsetX / KARE);
  const y = Math.floor(olay.offsetY / KARE);
  duvar[y][x] = !duvar[y][x];
  duvar[12][5] = false;
  duvar[12][35] = false;
  aramayiTemizle();
  ciz();
});

document.getElementById('rastgele').addEventListener('click', function () {
  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      duvar[y][x] = Math.random() < 0.3;
    }
  }
  duvar[12][5] = false;
  duvar[12][35] = false;
  aramayiTemizle();
  ciz();
});

document.getElementById('coz').addEventListener('click', bfs);
document.getElementById('dfs').addEventListener('click', dfs);

ciz();