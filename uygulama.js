const KARE = 20;
const SATIR = 25;
const SUTUN = 41;
const tuval = document.getElementById('tuval');
const cizim = tuval.getContext('2d');

const duvar = [];
for (let y = 0; y < SATIR; y++) {
  duvar.push([]);
  for (let x = 0; x < SUTUN; x++) {
    duvar[y].push(false);
  }
}

function ciz() {
  cizim.fillStyle = 'lightgray';
  cizim.fillRect(0, 0, SUTUN * KARE, SATIR * KARE);

  for (let y = 0; y < SATIR; y++) {
    for (let x = 0; x < SUTUN; x++) {
      if (duvar[y][x]) {
        cizim.fillStyle = 'black';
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

tuval.addEventListener('click', function (olay) {
  const x = Math.floor(olay.offsetX / KARE);
  const y = Math.floor(olay.offsetY / KARE);
  duvar[y][x] = !duvar[y][x];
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
  ciz();
});

ciz();