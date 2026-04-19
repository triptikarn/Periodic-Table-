// ── Element Data ────────────────────────────────────────────────────────────
// Format: symbol, name, color(0-9), gridCol, gridRow, atomicMass, density, meltingPt, boilingPt
const RAW = [
  'H','Hydrogen',0,1,1,1.008,0.08988,-259.16,-252.88,
  'He','Helium',1,18,1,4.003,0.1786,-272.2,-268.93,
  'Li','Lithium',2,1,2,6.94,0.534,180.5,1330,
  'Be','Beryllium',3,2,2,9.012,1.85,1287,2469,
  'B','Boron',4,13,2,10.81,2.08,2076,3927,
  'C','Carbon',0,14,2,12.011,1.821,null,null,
  'N','Nitrogen',0,15,2,14.007,1.251,-210,-195.8,
  'O','Oxygen',0,16,2,15.999,1.429,-218.8,-183,
  'F','Fluorine',0,17,2,18.998,1.696,-219.7,-188.1,
  'Ne','Neon',1,18,2,20.18,0.9002,-248.6,-246.1,
  'Na','Sodium',2,1,3,22.99,0.968,97.79,883,
  'Mg','Magnesium',3,2,3,24.305,1.738,650,1090,
  'Al','Aluminium',5,13,3,26.982,2.7,660.3,2470,
  'Si','Silicon',4,14,3,28.085,2.329,1414,3265,
  'P','Phosphorus',0,15,3,30.974,1.823,null,null,
  'S','Sulfur',0,16,3,32.06,2.07,115.2,444.6,
  'Cl','Chlorine',0,17,3,35.45,3.2,-101.6,-34,
  'Ar','Argon',1,18,3,39.948,1.784,-189.3,-185.9,
  'K','Potassium',2,1,4,39.098,0.862,63.55,759,
  'Ca','Calcium',3,2,4,40.078,1.55,842,1484,
  'Sc','Scandium',6,3,4,44.956,2.985,1541,2836,
  'Ti','Titanium',6,4,4,47.867,4.506,1668,3287,
  'V','Vanadium',6,5,4,50.942,6,1910,3407,
  'Cr','Chromium',6,6,4,51.996,7.19,1907,2671,
  'Mn','Manganese',6,7,4,54.938,7.21,1246,2061,
  'Fe','Iron',6,8,4,55.845,7.874,1538,2861,
  'Co','Cobalt',6,9,4,58.933,8.9,1495,2927,
  'Ni','Nickel',6,10,4,58.693,8.908,1455,2730,
  'Cu','Copper',6,11,4,63.546,8.96,1084.6,2562,
  'Zn','Zinc',5,12,4,65.38,7.14,419.5,907,
  'Ga','Gallium',5,13,4,69.723,5.91,29.76,2400,
  'Ge','Germanium',4,14,4,72.631,5.323,938.3,2833,
  'As','Arsenic',4,15,4,74.922,5.727,null,null,
  'Se','Selenium',0,16,4,78.971,4.81,220.9,685,
  'Br','Bromine',0,17,4,79.904,3.103,-7.35,59,
  'Kr','Krypton',1,18,4,83.798,3.749,-157.4,-153.2,
  'Rb','Rubidium',2,1,5,85.468,1.532,39.3,688,
  'Sr','Strontium',3,2,5,87.62,2.64,777,1377,
  'Y','Yttrium',6,3,5,88.906,4.472,1526,2930,
  'Zr','Zirconium',6,4,5,91.224,6.52,1855,4377,
  'Nb','Niobium',6,5,5,92.906,8.57,2477,4744,
  'Mo','Molybdenum',6,6,5,95.95,10.28,2623,4639,
  'Tc','Technetium',6,7,5,98,11,2157,4265,
  'Ru','Ruthenium',6,8,5,101.07,12.45,2334,4150,
  'Rh','Rhodium',6,9,5,102.906,12.41,1964,3695,
  'Pd','Palladium',6,10,5,106.42,12.023,1555,2963,
  'Ag','Silver',6,11,5,107.868,10.49,961.8,2162,
  'Cd','Cadmium',5,12,5,112.414,8.65,321.1,767,
  'In','Indium',5,13,5,114.818,7.31,156.6,2072,
  'Sn','Tin',5,14,5,118.71,7.365,231.9,2602,
  'Sb','Antimony',4,15,5,121.76,6.697,630.6,1635,
  'Te','Tellurium',4,16,5,127.6,6.24,449.5,988,
  'I','Iodine',0,17,5,126.904,4.933,113.7,184.3,
  'Xe','Xenon',1,18,5,131.293,5.894,-111.8,-108.1,
  'Cs','Cesium',2,1,6,132.905,1.93,28.55,671,
  'Ba','Barium',3,2,6,137.327,3.51,727,1845,
  'Hf','Hafnium',6,4,6,178.49,13.31,2233,4603,
  'Ta','Tantalum',6,5,6,180.948,16.69,3017,5458,
  'W','Tungsten',6,6,6,183.84,19.25,3422,5930,
  'Re','Rhenium',6,7,6,186.207,21.02,3186,5596,
  'Os','Osmium',6,8,6,190.23,22.59,3033,5012,
  'Ir','Iridium',6,9,6,192.217,22.56,2446,4130,
  'Pt','Platinum',6,10,6,195.084,21.45,1768.3,3825,
  'Au','Gold',6,11,6,196.967,19.3,1064.2,2970,
  'Hg','Mercury',5,12,6,200.592,13.534,-38.83,356.7,
  'Tl','Thallium',5,13,6,204.38,11.85,304,1473,
  'Pb','Lead',5,14,6,207.2,11.34,327.5,1749,
  'Bi','Bismuth',5,15,6,208.98,9.78,271.6,1564,
  'Po','Polonium',4,16,6,209,9.196,254,962,
  'At','Astatine',0,17,6,210,6.35,302,337,
  'Rn','Radon',1,18,6,222,9.73,-71.15,-61.7,
  'Fr','Francium',2,1,7,223,1.87,27,677,
  'Ra','Radium',3,2,7,226,5.5,960,1737,
  'Rf','Rutherfordium',6,4,7,267,23.2,2127,5527,
  'Db','Dubnium',6,5,7,268,29.3,null,null,
  'Sg','Seaborgium',6,6,7,269,35,null,null,
  'Bh','Bohrium',6,7,7,270,37.1,null,null,
  'Hs','Hassium',6,8,7,269,40.7,null,null,
  'Mt','Meitnerium',9,9,7,278,37.4,null,null,
  'Ds','Darmstadtium',9,10,7,281,34.8,null,null,
  'Rg','Roentgenium',9,11,7,282,28.7,null,null,
  'Cn','Copernicium',9,12,7,285,14,null,3297,
  'Nh','Nihonium',9,13,7,286,16,427,1157,
  'Fl','Flerovium',9,14,7,289,14,67,147,
  'Mc','Moscovium',9,15,7,289,13.5,397,1127,
  'Lv','Livermorium',9,16,7,293,12.9,436,812,
  'Ts','Tennessine',9,17,7,294,7.17,450,610,
  'Og','Oganesson',9,18,7,294,4.95,null,77,
  'La','Lanthanum',7,3,8,138.905,6.162,920,3464,
  'Ce','Cerium',7,4,8,140.116,6.77,795,3443,
  'Pr','Praseodymium',7,5,8,140.908,6.77,935,3130,
  'Nd','Neodymium',7,6,8,144.242,7.01,1024,3074,
  'Pm','Promethium',7,7,8,145,7.26,1042,3000,
  'Sm','Samarium',7,8,8,150.36,7.52,1072,1900,
  'Eu','Europium',7,9,8,151.964,5.264,826,1529,
  'Gd','Gadolinium',7,10,8,157.25,7.9,1312,3000,
  'Tb','Terbium',7,11,8,158.925,8.23,1356,3123,
  'Dy','Dysprosium',7,12,8,162.5,8.54,1407,2567,
  'Ho','Holmium',7,13,8,164.93,8.79,1461,2600,
  'Er','Erbium',7,14,8,167.259,9.066,1529,2868,
  'Tm','Thulium',7,15,8,168.934,9.32,1545,1950,
  'Yb','Ytterbium',7,16,8,173.045,6.9,824,1196,
  'Lu','Lutetium',7,17,8,174.967,9.841,1652,3402,
  'Ac','Actinium',8,3,9,227,10,1227,3227,
  'Th','Thorium',8,4,9,232.038,11.724,1750,4788,
  'Pa','Protactinium',8,5,9,231.036,15.37,1568,4027,
  'U','Uranium',8,6,9,238.029,19.1,1132,4131,
  'Np','Neptunium',8,7,9,237,20.45,639,4174,
  'Pu','Plutonium',8,8,9,244,19.816,639,3232,
  'Am','Americium',8,9,9,243,12,1176,2607,
  'Cm','Curium',8,10,9,247,13.51,1340,3110,
  'Bk','Berkelium',8,11,9,247,14.78,986,2627,
  'Cf','Californium',8,12,9,251,15.1,900,1470,
  'Es','Einsteinium',8,13,9,252,8.84,860,996,
  'Fm','Fermium',8,14,9,257,null,1527,null,
  'Md','Mendelevium',8,15,9,258,null,827,null,
  'No','Nobelium',8,16,9,259,null,827,null,
  'Lr','Lawrencium',8,17,9,266,null,1627,null,
];

const STRIDE = 9; // fields per element

// ── Build DOM ──────────────────────────────────────────────────────────────
const $scene   = document.getElementById('scene');
const $content = document.getElementById('scene-content');
const $tpl     = document.getElementById('element-tpl');

for (let i = 0, l = RAW.length / STRIDE; i < l; i++) {
  const o     = i * STRIDE;
  const $el   = $tpl.content.cloneNode(true);
  const $card = $el.querySelector('.element');

  $card.dataset.color      = RAW[o + 2];
  $card.style.gridColumn   = RAW[o + 3];
  $card.style.gridRow      = RAW[o + 4];

  $el.querySelector('.element-number').textContent = i + 1;
  $el.querySelector('.element-symbol').textContent = RAW[o];
  $el.querySelector('.element-title').textContent  = RAW[o + 1];

  const mass = RAW[o + 5];
  const dens = RAW[o + 6];
  const melt = RAW[o + 7];
  const boil = RAW[o + 8];

  $el.querySelector('.element-description').innerHTML =
    `Atomic mass: ${mass ?? '—'} u<br>` +
    `Density: ${dens ?? '—'} g/cm³<br>` +
    `Melting: ${melt != null ? melt + ' °C' : '—'}<br>` +
    `Boiling: ${boil != null ? boil + ' °C' : '—'}`;

  $content.appendChild($el);
}

const cards = [...document.querySelectorAll('#scene-content .element')];

// ── Mouse tilt ─────────────────────────────────────────────────────────────
const ptr = { x: 0, y: 0, rx: 15, ry: 20, cx: 15, cy: 20 };

document.addEventListener('pointermove', e => {
  const hw = innerWidth  * .5;
  const hh = innerHeight * .5;
  ptr.x = (e.clientX - hw) / hw;
  ptr.y = (e.clientY - hh) / hh;
});

// Smooth tilt loop
(function loop() {
  ptr.cx += (ptr.rx - ptr.cx) * .04;
  ptr.cy += (ptr.ry - ptr.cy) * .04;
  const rx =  ptr.y * ptr.cx;
  const ry = -ptr.x * ptr.cy;
  $scene.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  requestAnimationFrame(loop);
})();

// ── Layout functions ───────────────────────────────────────────────────────
const layouts = {

  // Flat periodic table view
  table() {
    ptr.rx = 15; ptr.ry = 20;
    cards.forEach($el => {
      $el.style.opacity   = 1;
      $el.style.transform = $el.classList.contains('is-expanded')
        ? 'translateZ(60px)'
        : 'translateZ(10px)';
    });
  },

  // All elements arranged on a sphere
  sphere() {
    ptr.rx = 40; ptr.ry = 360;
    const R = 320;
    cards.forEach(($el, i) => {
      const oz    = $el.classList.contains('is-expanded') ? 30 : 0;
      const phi   = Math.acos(-1 + (2 * i) / cards.length);
      const theta = Math.sqrt(cards.length * Math.PI) * phi;
      const sp    = Math.sin(phi);
      const x     = R * sp * Math.cos(theta);
      const y     = R * Math.cos(phi);
      const z     = R * sp * Math.sin(theta);
      const yaw   = Math.atan2(x, z);
      const pitch = -Math.atan2(y, Math.hypot(x, z));
      $el.style.opacity   = 1;
      $el.style.transform =
        `translate3d(${x}px,${y}px,${z + oz}px) rotateY(${yaw}rad) rotateX(${pitch}rad)`;
    });
  },

  // Elements arranged in a helix / spiral
  helix() {
    ptr.rx = 30; ptr.ry = 300;
    const R    = 420;
    const step = 0.16;
    const vs   = 3;
    const yOff = cards.length * vs / 2;
    cards.forEach(($el, i) => {
      const oz    = $el.classList.contains('is-expanded') ? 30 : 0;
      const theta = i * step + Math.PI;
      const y     = -(i * vs) + yOff;
      const x     = R * Math.sin(theta);
      const z     = R * Math.cos(theta);
      const yaw   = Math.atan2(x, z);
      const pitch = -Math.atan2(y, Math.hypot(x, z) * 2);
      $el.style.opacity   = 1;
      $el.style.transform =
        `translate3d(${x}px,${y}px,${z + oz}px) rotateY(${yaw}rad) rotateX(${pitch}rad)`;
    });
  },

  // 3D Grid - elements arranged in rows/cols with Z depth layers
  grid() {
    ptr.rx = 25; ptr.ry = 45;
    const cols    = 10;   // cards per row
    const colGap  = 75;
    const rowGap  = 90;
    const depthGap= 160;  // Z gap between layers
    const perLayer= cols * 4; // cards per depth layer

    cards.forEach(($el, i) => {
      const oz     = $el.classList.contains('is-expanded') ? 30 : 0;
      const col    = i % cols;
      const row    = Math.floor(i / cols) % 4;
      const layer  = Math.floor(i / perLayer);
      const layers = Math.ceil(cards.length / perLayer);

      const x = (col - (cols - 1) / 2) * colGap;
      const y = (row - 1.5) * rowGap;
      const z = oz + (layer - (layers - 1) / 2) * depthGap;

      $el.style.opacity   = 1;
      $el.style.transform = `translate3d(${x}px,${y}px,${z}px)`;
    });
  }
};

// ── Apply layout with stagger animation ───────────────────────────────────
function applyLayout(name) {
  $content.dataset.layout = name;

  // Shuffle for random stagger order
  const shuffled = [...cards].sort(() => Math.random() - .5);
  shuffled.forEach(($el, i) => {
    $el.style.transition =
      `transform 800ms ${i * 4}ms cubic-bezier(.77,0,.18,1),` +
      `opacity 600ms ${i * 4}ms`;
  });

  layouts[name]();
}

// ── Button clicks ──────────────────────────────────────────────────────────
const toggles = document.querySelectorAll('.controls .toggle');

document.addEventListener('click', e => {

  // Layout toggle buttons
  const $tog = e.target.closest('.controls .toggle');
  if ($tog) {
    toggles.forEach(b => b.classList.remove('is-active'));
    $tog.classList.add('is-active');
    cards.forEach($el => $el.classList.remove('is-expanded'));
    applyLayout($tog.id);
    return;
  }

  // Card expand / collapse
  const $card = e.target.closest('#scene-content .element');
  const shouldExpand = $card && !$card.classList.contains('is-expanded');

  cards.forEach($el => $el.classList.remove('is-expanded'));
  if (shouldExpand) $card.classList.add('is-expanded');

  const cur = $content.dataset.layout;
  cards.forEach($el => {
    $el.style.transition =
      'transform 350ms cubic-bezier(.34,1.56,.64,1), opacity 300ms';
  });
  layouts[cur]();
});

// Esc key to collapse expanded card
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!cards.some($el => $el.classList.contains('is-expanded'))) return;
  cards.forEach($el => $el.classList.remove('is-expanded'));
  const cur = $content.dataset.layout;
  cards.forEach($el => {
    $el.style.transition = 'transform 350ms cubic-bezier(.34,1.56,.64,1)';
  });
  layouts[cur]();
});

// ── Intro animation ────────────────────────────────────────────────────────
// Elements start scattered randomly and fly into table position
cards.forEach($el => {
  const angle = Math.random() * 360;
  const dist  = 800 + Math.random() * 400;
  $el.style.transition = 'none';
  $el.style.opacity    = '0';
  $el.style.transform  =
    `translate3d(` +
      `${Math.cos(angle) * dist}px,` +
      `${Math.sin(angle) * dist}px,` +
      `${-200 + Math.random() * -300}px` +
    `)`;
});

setTimeout(() => {
  cards.forEach($el => { $el.style.opacity = '1'; });
  applyLayout('table');
}, 80);
