// The 21004 stock profile is model-specific. All swaps are shared.
// Stock ratings use factory specifications. Stage 1-3 are gameplay tune targets.
// Torque curve points between published factory peaks are approximations.
const STOCK_2104_CURVE = [
  [800, 115], [1200, 132], [1800, 145], [2500, 155],
  [3200, 165], [4000, 170], [4800, 168], [5400, 169], [5600, 169.3],
  [5900, 150], [6200, 0],
];
const M57_CURVE = [
  [800, 300], [1000, 380], [1250, 500], [1500, 570],
  [1750, 580], [2250, 580], [2750, 560], [3200, 525],
  [3600, 490], [4000, 475], [4400, 456.54], [4800, 390], [5100, 0],
];
const JZ_CURVE = [
  [800, 180], [1000, 230], [1500, 300], [2000, 350],
  [2500, 390], [3000, 425], [3600, 451], [4200, 440],
  [4800, 405], [5200, 375], [5600, 351.17], [6200, 311],
  [6800, 250], [7100, 0],
];

export const ENGINE_SWAPS_21004 = [
  {
    id: 'stock-18',
    name: 'Штатный 1.8',
    code: 'ВАЗ-2104 1.8',
    description: 'Родной атмосферный мотор · заводская конфигурация игры',
    fuel: 'Бензин',
    factoryHp: 135,
    factoryTorqueNm: 170,
    powerRpm: 5600,
    torqueRpm: 4000,
    idleRpm: 850,
    revLimit: 6200,
    shiftUpRpm: 5900,
    shiftDownRpm: 2200,
    throttleResponse: 9.5,
    efficiency: 0.9,
    torqueCurve: STOCK_2104_CURVE,
    gearbox: null,
    stageMultipliers: [1, 154 / 135, 178 / 135, 209 / 135],
  },
  {
    id: 'm57-biturbo', price: 5000, litres: '3.0',
    name: 'M57 Bi-Turbo',
    code: 'M57D30T2',
    description: '3.0 дизель · последовательный twin-turbo',
    fuel: 'Дизель',
    factoryHp: 286,
    factoryTorqueNm: 580,
    powerRpm: 4400,
    torqueRpm: 1750,
    idleRpm: 780,
    revLimit: 5000,
    shiftUpRpm: 4650,
    shiftDownRpm: 1750,
    throttleResponse: 8.5,
    efficiency: 0.88,
    torqueCurve: M57_CURVE,
    gearbox: {
      name: 'ZF 6HP26',
      // 6HP26 ratios; final drive is the gameplay calibration for the 21004 chassis.
      ratios: [4.17, 2.34, 1.52, 1.14, 0.87, 0.69],
      finalDrive: 2.56,
    },
    stageMultipliers: [1, 1.12, 1.25, 1.4],
  },
  {
    id: '2jz-gte', price: 4700, litres: '3.0',
    name: '2JZ-GTE',
    code: '2JZ-GTE VVT-i',
    description: '3.0 бензин · последовательный twin-turbo',
    fuel: 'Бензин',
    factoryHp: 280,
    factoryTorqueNm: 451,
    powerRpm: 5600,
    torqueRpm: 3600,
    idleRpm: 750,
    revLimit: 7000,
    shiftUpRpm: 6500,
    shiftDownRpm: 3000,
    throttleResponse: 10.5,
    efficiency: 0.9,
    torqueCurve: JZ_CURVE,
    gearbox: {
      name: '6-speed V161 ratio set',
      // Late JDM ratios; V161 is the commonly used enthusiast name.
      ratios: [3.724, 2.246, 1.541, 1.205, 1.0, 0.818],
      finalDrive: 3.266,
    },
    stageMultipliers: [1, 1.18, 1.43, 1.79],
  },
  // Slots are persisted in local/cloud profiles. Append only; sort the UI separately.
  {
    id: 'b58', name: 'BMW B58', code: 'B58B30M0', price: 6200, litres: '3.0',
    description: '340i F30 · 3.0 л · рядная шестёрка, TwinScroll', fuel: 'Бензин',
    factoryHp: 326, factoryTorqueNm: 450, powerRpm: 5500, torqueRpm: 1380,
    idleRpm: 750, revLimit: 7000, shiftUpRpm: 6550, shiftDownRpm: 2450,
    throttleResponse: 10, efficiency: 0.9,
    torqueCurve: [[750,185],[1000,310],[1380,450],[5000,450],[5500,416.3],[6000,378],[6500,346],[7000,302],[7200,0]],
    gearbox: {name:'6MT', ratios:[4.11,2.32,1.54,1.18,1,0.85], finalDrive:3.23},
    stageMultipliers: [1,1.18,1.32,1.52],
  },
  {
    id: 'rb25det', name: 'Nissan RB25DET', code: 'RB25DET NEO', price: 4200, litres: '2.5',
    description: 'Skyline R34 25GT Turbo · 2.5 л · рядная шестёрка NEO', fuel: 'Бензин',
    factoryHp: 280, factoryTorqueNm: 343, powerRpm: 6400, torqueRpm: 3200,
    idleRpm: 800, revLimit: 7000, shiftUpRpm: 6750, shiftDownRpm: 2900,
    throttleResponse: 9.2, efficiency: 0.9,
    torqueCurve: [[800,132],[1400,179],[2100,235],[2700,305],[3200,343],[4400,335],[5400,322],[6000,315],[6400,307.28],[7000,248],[7150,0]],
    gearbox: {name:'5MT', ratios:[3.214,1.925,1.302,1,0.752], finalDrive:4.111},
    stageMultipliers: [1,1.15,1.34,1.55],
  },
  {
    id: 'sr20det', name: 'Nissan SR20DET', code: 'SR20DET', price: 3200, litres: '2.0',
    description: 'Silvia S15 Spec-R 6MT · 2.0 л · рядная турбочетвёрка', fuel: 'Бензин',
    factoryHp: 250, factoryTorqueNm: 275, powerRpm: 6400, torqueRpm: 4800,
    idleRpm: 800, revLimit: 7200, shiftUpRpm: 6800, shiftDownRpm: 3150,
    throttleResponse: 10.8, efficiency: 0.9,
    torqueCurve: [[800,104],[1500,146],[2300,187],[3100,243],[3800,263],[4800,275],[6000,274],[6400,274.36],[7200,209],[7400,0]],
    gearbox: {name:'6MT', ratios:[3.626,2.2,1.541,1.213,1,0.767], finalDrive:3.692},
    stageMultipliers: [1,1.14,1.3,1.48],
  },
  {
    // Chevrolet Performance crate LS3: 430 US hp = 436 PS, 425 lb-ft = 576 Nm.
    id: 'ls3', name: 'GM LS3', code: 'LS3', price: 7800, litres: '6.2',
    description: 'Chevrolet Performance · 6.2 л · атмосферный V8', fuel: 'Бензин',
    factoryHp: 436, factoryTorqueNm: 576, powerRpm: 5900, torqueRpm: 4600,
    idleRpm: 750, revLimit: 6600, shiftUpRpm: 6250, shiftDownRpm: 2400,
    throttleResponse: 12, efficiency: 0.9,
    torqueCurve: [[750,300],[1300,405],[2000,465],[3000,512],[3900,552],[4600,576],[5200,551],[5600,533],[5900,519.04],[6600,412],[6800,0]],
    gearbox: {name:'6MT', ratios:[2.66,1.78,1.3,1,0.74,0.5], finalDrive:3.42},
    stageMultipliers: [1,1.07,1.16,1.29],
  },
];

// BMW E36 325i (M50B25) prototype. Peak ratings are reference values;
// intermediate torque points and final-drive calibration are gameplay approximations.
const BMW_E36_325I = {
  id: 'bmw-e36-m50b25',
  name: 'BMW E36 325i',
  code: 'M50B25',
  description: '2.5 бензин · атмосферная рядная шестёрка',
  fuel: 'Бензин',
  factoryHp: 192,
  factoryTorqueNm: 245,
  powerRpm: 5900,
  torqueRpm: 4200,
  idleRpm: 750,
  revLimit: 6500,
  shiftUpRpm: 6200,
  shiftDownRpm: 2600,
  throttleResponse: 10,
  efficiency: 0.9,
  torqueCurve: [
    [750, 160], [1000, 180], [1500, 205], [2000, 220],
    [2500, 232], [3000, 240], [4200, 245], [4500, 242],
    [5000, 238], [5500, 235], [5900, 228.55], [6300, 202], [6600, 0],
  ],
  gearbox: {
    name: '5-speed manual · prototype',
    ratios: [4.23, 2.52, 1.66, 1.22, 1.0],
    finalDrive: 3.15,
  },
  stageMultipliers: [1, 1.08, 1.18, 1.32],
};
export const ENGINE_STAGE_LABELS = ['Сток', 'Stage 1', 'Stage 2', 'Stage 3'];
// Stable slot IDs, displayed by installed power (then torque) with stock pinned.
export function engineOrder(model, levels) {
  const options = ENGINE_SWAPS_21004.map((_, slot) => slot).slice(1);
  const specs = options.map(slot => engineSetup(model, slot, levels[slot]));
  return [0, ...options.sort((a,b) => specs[a-1].hp - specs[b-1].hp ||
    specs[a-1].peakTorqueNm - specs[b-1].peakTorqueNm)];
}

export function engineSetup(model, swap = 0, stage = 0) {
  if (!swap && model !== 3 && model !== 4) return null;
  const selected = !swap && model === 4 ? BMW_E36_325I : ENGINE_SWAPS_21004[swap] ?? ENGINE_SWAPS_21004[0];
  const level = Math.max(0, Math.min(3, stage | 0));
  const multiplier = selected.stageMultipliers[level];
  const curve = selected.torqueCurve.map(([rpm, torque]) => [rpm, torque * multiplier]);
  return {
    id: selected.id,
    name: selected.name,
    code: selected.code,
    description: selected.description,
    fuel: selected.fuel,
    label: ENGINE_STAGE_LABELS[level],
    hp: Math.round(selected.factoryHp * multiplier),
    peakTorqueNm: Math.round(selected.factoryTorqueNm * multiplier),
    powerRpm: selected.powerRpm,
    torqueRpm: selected.torqueRpm,
    idleRpm: selected.idleRpm,
    revLimit: selected.revLimit,
    shiftUpRpm: selected.shiftUpRpm,
    shiftDownRpm: selected.shiftDownRpm,
    throttleResponse: selected.throttleResponse,
    efficiency: selected.efficiency,
    torqueCurve: curve,
    gearbox: selected.gearbox,
  };
}
