const KARE = 20;
const SATIR = 25;
const SUTUN = 41;
const tuval = document.getElementById('tuval');
const cizim = tuval.getContext('2d');

const duvar = [];
const goruldu = [];
for (let y = 0; y < SATIR; y++) {
  duvar.push([]);
  goruldu.push([]);
  for (let x = 0; x < SUTUN; x++) {
    duvar[y].push(false);
    goruldu[y].push(false);
  }
}

function ciz() {
  cizim.fillStyle = 'lightgray';
  cizim.fillRect(0, 0, SUTUN * KARE, SATIR * KARE);

  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      if (duvar[y][x]) {
        cizim.fillStyle = 'black';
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
    }
  }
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

    const komsular = [[y - 1, x], [y + 1, x], [y, x - 1], [y, x + 1]];
    for (let i = 0; i < komsular.length; i++) {
      const ky = komsular[i][0];
      const kx = komsular[i][1];

      if (ky >= 0 && ky < SATIR && kx >= 0 && kx < SUTUN) {
        if (!duvar[ky][kx] && !goruldu[ky][kx]) {
          goruldu[ky][kx] = true;
          kuyruk.push([ky, kx]);
        }
      }
    }
  }
  ciz();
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

ciz();