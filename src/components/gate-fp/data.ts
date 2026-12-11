export interface SeriesPoint {
  x: number[];
  m: number[];
  se: number[];
}

export interface BraxCurveEnv {
  env: string;
  name: string;
  dof: string;
  params: string;
  seeds: number;
  category: 'high-dof' | 'locomotion' | 'boundary';
  deltaLabel: string;
  trigRate: string;
  win: boolean;
  shac: SeriesPoint;
  fp: SeriesPoint;
}

export const BRAX_CURVES: BraxCurveEnv[] = [
  {
    env: 'humanoidstandup',
    name: 'HumanoidStandup',
    dof: '17-DoF',
    params: '20,945',
    seeds: 2,
    category: 'high-dof',
    deltaLabel: '+914.0 (2/2)',
    trigRate: '55%',
    win: true,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 220],
      m: [497.445, 786.22, 983.99, 609.35, 1176.3, 1408.39, 818.99, 1327.225, 1073.21],
      se: [4.795, 42.35, 237.4, 28.5, 22.53, 36.45, 246.77, 242.165, 458.3],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 220],
      m: [497.445, 1640.085, 1811.815, 1687.195, 1845.165, 1819.18, 1832.075, 2154.12, 1975.17],
      se: [4.795, 17.105, 74.075, 100.165, 28.395, 53.76, 171.385, 77.12, 129.06],
    },
  },
  {
    env: 'humanoid',
    name: 'Humanoid',
    dof: '17-DoF',
    params: '20,945',
    seeds: 2,
    category: 'high-dof',
    deltaLabel: '+24.7 (2/2)',
    trigRate: '54%',
    win: true,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 220],
      m: [383.175, 351.995, 347.205, 355.94, 371.045, 367.585, 365.7, 363.095, 351.195],
      se: [1.155, 8.025, 16.135, 8.49, 4.235, 1.965, 1.84, 0.135, 13.315],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 220],
      m: [383.175, 388.575, 387.99, 385.855, 390.53, 389.61, 378.775, 386.155, 389.29],
      se: [1.155, 1.775, 0.49, 0.005, 6.6, 3.21, 0.335, 4.855, 5.49],
    },
  },
  {
    env: 'pusher',
    name: 'Pusher',
    dof: '7-DoF arm',
    params: '6,151',
    seeds: 2,
    category: 'high-dof',
    deltaLabel: '+12.5 (2/2)',
    trigRate: '47%',
    win: true,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 160],
      m: [-34.765, -39.58, -31.535, -66.295, -42.71, -41.36, -42.02],
      se: [4.295, 8.54, 1.065, 2.585, 7.77, 9.73, 6.27],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 160],
      m: [-34.765, -34.075, -27.74, -30.19, -35.185, -27.09, -26.345],
      se: [4.295, 7.705, 0.72, 4.18, 9.145, 1.15, 0.115],
    },
  },
  {
    env: 'halfcheetah',
    name: 'HalfCheetah',
    dof: '6-DoF',
    params: '5,702',
    seeds: 3,
    category: 'locomotion',
    deltaLabel: '+93.6 (3/3)',
    trigRate: '50%',
    win: true,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300],
      m: [
        -1.493, -13.523, -18.123, -22.183, -19.78, -14.077, 16.653, 11.573, 5.573, -12.563, -16.337,
      ],
      se: [1.142, 4.353, 12.581, 16.908, 15.326, 12.649, 28.751, 28.9, 21.525, 6.279, 5.218],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300],
      m: [-1.493, 14.783, 64.69, 90.333, 87.193, 101.793, 99.783, 95.203, 81.297, 90.217, 85.987],
      se: [1.142, 30.808, 37.666, 42.755, 41.239, 48.393, 42.86, 49.731, 55.183, 53.603, 52.454],
    },
  },
  {
    env: 'hopper',
    name: 'Hopper',
    dof: '3-DoF',
    params: '5,123',
    seeds: 3,
    category: 'locomotion',
    deltaLabel: '+34.1 (2/3)',
    trigRate: '50%',
    win: true,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360],
      m: [
        67.45, 249.467, 233.987, 242.757, 209.493, 277.487, 296.683, 288.67, 260.12, 261.013,
        255.827, 275.647, 298.773,
      ],
      se: [
        2.801, 20.224, 21.56, 26.555, 23.746, 22.36, 13.734, 9.447, 6.759, 20.846, 21.844, 16.836,
        16.137,
      ],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360],
      m: [
        67.45, 269.973, 281.22, 303.94, 302.58, 301.35, 303.407, 308.267, 316.683, 309.203, 312.11,
        310.603, 309.97,
      ],
      se: [
        2.801, 4.902, 17.655, 6.97, 6.299, 6.182, 7.381, 13.52, 17.617, 18.393, 18.59, 15.329,
        12.743,
      ],
    },
  },
  {
    env: 'walker2d',
    name: 'Walker2d',
    dof: '6-DoF',
    params: '5,702',
    seeds: 3,
    category: 'locomotion',
    deltaLabel: '+26.9 (3/3)',
    trigRate: '51%',
    win: true,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360],
      m: [
        71.253, 153.777, 148.88, 150.553, 147.083, 147.57, 144.057, 142.617, 141.527, 147.653,
        148.66, 148.963, 149.353,
      ],
      se: [
        0.867, 2.474, 5.849, 11.563, 10.418, 4.566, 10.248, 13.486, 10.49, 11.732, 3.761, 4.546,
        2.654,
      ],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360],
      m: [
        71.253, 155.147, 168.543, 174.747, 176.633, 180.213, 178.537, 181.017, 181.253, 169.99,
        174.203, 174.627, 178.947,
      ],
      se: [
        0.867, 9.909, 7.004, 3.109, 3.459, 2.826, 2.598, 2.01, 2.701, 1.722, 1.877, 4.342, 0.592,
      ],
    },
  },
  {
    env: 'ant',
    name: 'Ant',
    dof: '8-DoF',
    params: '6,472',
    seeds: 3,
    category: 'boundary',
    deltaLabel: '−39.5 (0/3)',
    trigRate: '15%',
    win: false,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300],
      m: [
        74.28, 105.613, 121.457, 138.1, 157.92, 181.037, 202.287, 219.027, 241.603, 262.97, 284.903,
      ],
      se: [0.839, 13.5, 10.769, 10.119, 15.448, 10.617, 8.157, 5.631, 3.0, 8.817, 18.167],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300],
      m: [74.28, 103.653, 126.417, 133.18, 150.6, 157.34, 171.8, 200.903, 206.93, 225.75, 238.29],
      se: [0.839, 12.148, 8.703, 6.636, 8.307, 7.153, 1.111, 7.286, 9.044, 8.838, 12.424],
    },
  },
  {
    env: 'inverted_double_pendulum',
    name: 'Inv. Double Pendulum',
    dof: '1-DoF',
    params: '4,801',
    seeds: 3,
    category: 'boundary',
    deltaLabel: '−36.5 (1/3)',
    trigRate: '35%',
    win: false,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240],
      m: [64.867, 289.937, 315.397, 429.557, 401.733, 398.78, 528.643, 616.083, 618.203],
      se: [57.614, 23.237, 88.949, 82.146, 77.826, 17.079, 19.525, 33.33, 53.958],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240],
      m: [64.867, 504.157, 526.667, 525.03, 596.503, 532.417, 542.813, 518.39, 592.08],
      se: [57.614, 64.295, 9.828, 18.246, 38.673, 15.209, 39.151, 80.077, 61.082],
    },
  },
  {
    env: 'reacher',
    name: 'Reacher',
    dof: '2-DoF',
    params: '5,058',
    seeds: 3,
    category: 'boundary',
    deltaLabel: '−0.9 (0/3)',
    trigRate: '51%',
    win: false,
    shac: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240],
      m: [-13.647, -12.963, -12.32, -11.437, -11.53, -11.337, -11.137, -11.14, -12.283],
      se: [0.629, 0.371, 0.543, 0.037, 0.355, 0.165, 0.102, 0.237, 1.258],
    },
    fp: {
      x: [0, 30, 60, 90, 120, 150, 180, 210, 240],
      m: [-13.647, -13.247, -12.513, -12.69, -13.233, -12.767, -12.423, -12.587, -12.16],
      se: [0.629, 0.495, 0.212, 0.145, 0.444, 0.862, 0.624, 0.668, 0.488],
    },
  },
];

export interface DiagnosticFigure {
  id: string;
  label: string;
  title: string;
  src: string;
  caption: string;
}

export const DIAGNOSTIC_FIGURES: DiagnosticFigure[] = [
  {
    id: 'method',
    label: 'Pipeline',
    title: 'Gate-FP Four-Stage Pipeline',
    src: '/gate-fp/figures/fig_method.png',
    caption:
      'The policy sees the critic only through ∇_s V_φ: fitted critics are accurate in value (4–16% error) yet far off in derivative (60–74%). Gate-FP checks SHAC’s direction with two forward rollouts and, only when it fails, re-weights a temporal subspace with forward probes, rescaled to SHAC’s norm.',
  },
  {
    id: 'ratio',
    label: 'Harm vs. Ratio ρ',
    title: 'One Scale for All Cells: The ρ = 1 Threshold',
    src: '/gate-fp/figures/harm_vs_ratio.png',
    caption:
      'Across 440 T2 cells (policies, horizons, critics, repairs), mean harm is 0.001 for ρ < 0.5 and 0.011 for ρ ∈ [0.5, 1), transitioning sharply at ρ = 1. Above ρ = 1, random alignment saturates at 1/2 while late-training adverse sign flips reach 0.85–0.96.',
  },
  {
    id: 'eps',
    label: 'Near-Optimum 1/2 Barrier',
    title: 'Harm Tends to 1/2 as ε → 0 for Any Partial Repair',
    src: '/gate-fp/figures/harm_vs_eps.png',
    caption:
      'Near a nondegenerate maximizer θ*, any critic with nonvanishing error creates additive noise (ρ ~ 1/ε). Leading repair buys a pre-asymptotic margin but eventually returns to 1/2; only full replacement (or Gate-FP subspace projection) escapes the limit.',
  },
  {
    id: 'omega',
    label: 'Oracle Overlap ω',
    title: 'When Leading-Direction Repair Helps',
    src: '/gate-fp/figures/harm_vs_omega.png',
    caption:
      'Harm after leading repair decreases monotonically with the oracle overlap ω = Σ γ^(2b) (u_1^T D g)² / Σ γ^(2b) ‖D g‖² under controlled synthetic errors (a) and learned MC/TD(λ) critics (b).',
  },
];

export interface FlowFilmstrip {
  env: string;
  label: string;
  dof: string;
  trig: string;
  gif: string;
  note: string;
}

export const FLOW_FILMSTRIPS: FlowFilmstrip[] = [
  {
    env: 'hopper',
    label: 'Hopper',
    dof: '3-DoF · 5,123 params',
    trig: '50% gate rate',
    gif: '/gate-fp/renders/flow_hopper.gif',
    note: 'Gate fires when terminal adjoint flips 180° (cos = −1.00 at b = 96), steering Hopper to 4.09m forward travel vs. 2.79m for SHAC.',
  },
  {
    env: 'walker2d',
    label: 'Walker2d',
    dof: '6-DoF · 5,702 params',
    trig: '51% gate rate',
    gif: '/gate-fp/renders/flow_walker2d.gif',
    note: 'Forward probes recalibrate bipedal stride updates across 3/3 seeds (+26.9 return, 3.6× tighter standard error).',
  },
  {
    env: 'halfcheetah',
    label: 'HalfCheetah',
    dof: '6-DoF · 5,702 params',
    trig: '50% gate rate',
    gif: '/gate-fp/renders/flow_halfcheetah.gif',
    note: 'Replaces stalled SHAC steps (−7.8 mean) with calibrated galloping updates (85.8 mean, best seed 153.5, 17.91m).',
  },
  {
    env: 'ant',
    label: 'Ant (Boundary)',
    dof: '8-DoF · 6,472 params',
    trig: '15% gate rate',
    gif: '/gate-fp/renders/flow_ant.gif',
    note: 'Regime boundary: blue bars dominate because SHAC’s critic rarely flips sign on Ant (gate triggers only 15% of steps).',
  },
];

export interface RolloutPair {
  id: string;
  name: string;
  dof: string;
  shacGif: string;
  oursGif: string;
  shacMetric: string;
  oursMetric: string;
  delta: string;
  summary: string;
}

export const ROLLOUT_PAIRS: RolloutPair[] = [
  {
    id: 'halfcheetah',
    name: '6-DoF HalfCheetah',
    dof: '18-D obs · 5,702 params · H = 16',
    shacGif: '/gate-fp/renders/demo_halfcheetah_shac.gif',
    oursGif: '/gate-fp/renders/demo_halfcheetah_ours.gif',
    shacMetric: '−7.8 ± 9.2',
    oursMetric: '85.8 ± 53.7 (best seed 153.5)',
    delta: '+93.6 (3/3 wins)',
    summary:
      'Under paired initializations and batches, SHAC stalls near zero velocity (even with conservative lr = 3e−3 at J = 12.7), while Gate-FP unlocks sustained galloping up to 17.91m.',
  },
  {
    id: 'hopper',
    name: '3-DoF Hopper',
    dof: '11-D obs · 5,123 params · H = 16',
    shacGif: '/gate-fp/renders/demo_hopper_shac.gif',
    oursGif: '/gate-fp/renders/demo_hopper_ours.gif',
    shacMetric: '276.7 ± 16.7 (2.79m)',
    oursMetric: '310.9 ± 15.5 (4.09m)',
    delta: '+34.1 (+1.30m)',
    summary:
      'Single-step mechanistic checks confirm a 180° critic gradient flip at window end b = 96; Gate-FP restores positive alignment (cos +0.393 vs. −0.381) and beats both SHAC 2N and tuned BPTT.',
  },
  {
    id: 'ant',
    name: '8-DoF Ant (Boundary)',
    dof: '27-D obs · 6,472 params · H = 16',
    shacGif: '/gate-fp/renders/demo_ant_shac.gif',
    oursGif: '/gate-fp/renders/demo_ant_ours.gif',
    shacMetric: '263.2 ± 7.9',
    oursMetric: '223.7 ± 9.9',
    delta: '−39.5',
    summary:
      'Low-flip regime boundary: on this start clip Gate-FP reaches 259.1 vs. 205.8, though mean return favors SHAC.',
  },
];

export interface BraxTableRow {
  env: string;
  spec: string;
  budget: string;
  shac: string;
  gateFp: string;
  trig: string;
  delta: string;
  note: string;
  win: boolean;
  dividerBefore?: boolean;
}

export const BRAX_TABLE_ROWS: BraxTableRow[] = [
  {
    env: 'HumanoidStandup',
    spec: '17-DoF, 20,945',
    budget: '64 / 220 / 2',
    shac: '1,073.1 ± 151.2',
    gateFp: '1,987.1 ± 74.4',
    trig: '0.55',
    delta: '+914.0',
    note: '2/2 wins (+85.2%); beats SHAC peak by iter 30',
    win: true,
  },
  {
    env: 'Humanoid',
    spec: '17-DoF, 20,945',
    budget: '64 / 220 / 2',
    shac: '360.0 ± 3.9',
    gateFp: '384.7 ± 3.6',
    trig: '0.54',
    delta: '+24.7',
    note: '2/2 wins; SHAC drops below init (383 → 360)',
    win: true,
  },
  {
    env: 'Pusher',
    spec: '7-DoF arm, 6,151',
    budget: '32 / 160 / 2',
    shac: '−42.0 ± 7.9',
    gateFp: '−29.5 ± 2.7',
    trig: '0.47',
    delta: '+12.5',
    note: '2/2 wins; smooth convergence vs. collapse',
    win: true,
  },
  {
    env: 'HalfCheetah',
    spec: '6-DoF, 5,702',
    budget: '64 / 300 / 3',
    shac: '−7.8 ± 9.2',
    gateFp: '85.8 ± 53.7',
    trig: '0.50',
    delta: '+93.6',
    note: '3/3 wins; best seed 153.5; conservative SHAC: 12.7',
    win: true,
  },
  {
    env: 'Hopper',
    spec: '3-DoF, 5,123',
    budget: '64 / 360 / 3',
    shac: '276.7 ± 16.7',
    gateFp: '310.9 ± 15.5',
    trig: '0.50',
    delta: '+34.1',
    note: 'High flip; travel 4.09m vs. 2.79m (8/8 starts)',
    win: true,
  },
  {
    env: 'Walker2d',
    spec: '6-DoF, 5,702',
    budget: '64 / 360 / 3',
    shac: '149.0 ± 3.4',
    gateFp: '175.9 ± 1.0',
    trig: '0.51',
    delta: '+26.9',
    note: '3/3 wins; 3.6× smaller standard error',
    win: true,
  },
  {
    env: 'Ant',
    spec: '8-DoF, 6,472',
    budget: '64 / 300 / 3',
    shac: '263.2 ± 7.9',
    gateFp: '223.7 ± 9.9',
    trig: '0.15',
    delta: '−39.5',
    note: 'Low-flip regime boundary; SHAC already stable',
    win: false,
    dividerBefore: true,
  },
  {
    env: 'Inv. Double Pend.',
    spec: '1-DoF, 4,801',
    budget: '64 / 240 / 3',
    shac: '587.6 ± 22.1',
    gateFp: '551.1 ± 54.3',
    trig: '0.35',
    delta: '−36.5',
    note: 'Smooth low-DoF; best seed: SHAC 675.3, Gate-FP 676.2',
    win: false,
  },
  {
    env: 'Reacher',
    spec: '2-DoF, 5,058',
    budget: '64 / 240 / 3',
    shac: '−11.5 ± 0.5',
    gateFp: '−12.4 ± 0.6',
    trig: '0.51',
    delta: '−0.9',
    note: 'Smooth low-DoF; SHAC leads 3/3 seeds',
    win: false,
  },
];

export interface CoreBenchmarkRow {
  benchmark: string;
  method: string;
  horizon: string;
  div: string;
  ret: string;
  trig: string;
  note: string;
  highlight?: boolean;
  danger?: boolean;
  dividerBefore?: boolean;
}

export const CORE_TABLE_ROWS: CoreBenchmarkRow[] = [
  {
    benchmark: 'T2 Obstacle (p = 386)',
    method: 'SHAC N / 2N',
    horizon: 'H = 8 (16×)',
    div: '1/8, 0/8',
    ret: '−22,126 / −115.0 ± 2.0',
    trig: '—',
    note: 'SHAC N diverges; 2N lags by 6.7',
    danger: true,
  },
  {
    benchmark: 'T2 Obstacle (p = 386)',
    method: 'Gate-FP4 (ours)',
    horizon: 'H = 8 (16×)',
    div: '0/8',
    ret: '−108.28 ± 0.07',
    trig: '0.58',
    note: '+6.73 vs. SHAC 2N (8/8 wins, CI [+3.3, +10.6])',
    highlight: true,
  },
  {
    benchmark: 'T3 CartPole (p = 1,281)',
    method: 'BPTT (default / tuned)',
    horizon: 'full (1×)',
    div: '0/8',
    ret: '−164.2 / −121.4 ± 2.3',
    trig: '—',
    note: '13% / 44% upright; 10¹⁰ gradient explosion',
    dividerBefore: true,
  },
  {
    benchmark: 'T3 CartPole (p = 1,281)',
    method: 'SHAC N / 2N',
    horizon: 'H = 16 (16×)',
    div: '5/8, 3/8',
    ret: '−31,205 / −22,173',
    trig: '—',
    note: 'Catastrophic short-horizon divergence',
    danger: true,
  },
  {
    benchmark: 'T3 CartPole (p = 1,281)',
    method: 'Gate-FP4 (ours)',
    horizon: 'H = 16 (16×)',
    div: '0/8',
    ret: '−121.01 ± 1.30',
    trig: '0.33',
    note: '52% upright; matches tuned BPTT at 16× shorter graph',
    highlight: true,
  },
  {
    benchmark: 'T3 CartPole (p = 1,281)',
    method: 'SHAC N / 2N',
    horizon: 'H = 32 (8×)',
    div: '0/8, 0/8',
    ret: '−106.3 ± 10.4 / −139.5 ± 23.5',
    trig: '—',
    note: 'SHAC N leads at the longer window',
  },
  {
    benchmark: 'T3 CartPole (p = 1,281)',
    method: 'Gate-FP4 (ours)',
    horizon: 'H = 32 (8×)',
    div: '0/8',
    ret: '−113.3 ± 5.9',
    trig: '0.20',
    note: 'Lower variance than both; vs. 2N not significant',
    highlight: true,
  },
  {
    benchmark: 'T4 12-D Coupled (p = 3,270)',
    method: 'SHAC N / 2N',
    horizon: 'H = 8 (20×)',
    div: '8/8, 8/8',
    ret: '−31,315 / −20,436',
    trig: '—',
    note: '100% divergence for both N and 2N',
    danger: true,
    dividerBefore: true,
  },
  {
    benchmark: 'T4 12-D Coupled (p = 3,270)',
    method: 'Gate-FP4 (ours)',
    horizon: 'H = 8 (20×)',
    div: '0/8',
    ret: '−657.25 ± 14.8',
    trig: '0.58',
    note: '0/8 divergence; +62.6 over FP2 (7/8 wins)',
    highlight: true,
  },
  {
    benchmark: 'T4 12-D Coupled (p = 3,270)',
    method: 'SHAC N / 2N',
    horizon: 'H = 16 (10×)',
    div: '0/8, 0/8',
    ret: '−632.5 / −640.0 ± 32.7',
    trig: '—',
    note: 'High variance across seeds',
  },
  {
    benchmark: 'T4 12-D Coupled (p = 3,270)',
    method: 'Gate-FP4 (ours)',
    horizon: 'H = 16 (10×)',
    div: '0/8',
    ret: '−561.8 ± 3.0',
    trig: '0.46',
    note: '+78.2 vs. SHAC 2N (8/8 wins, 11× smaller SE)',
    highlight: true,
  },
  {
    benchmark: 'Brax Hopper (5 seeds)',
    method: 'BPTT (c100 / c10)',
    horizon: 'full (1×)',
    div: '0/5',
    ret: '250.0 / 261.3 ± 11.9',
    trig: '—',
    note: 'GPU spring contact physics (T = 128)',
    dividerBefore: true,
  },
  {
    benchmark: 'Brax Hopper (5 seeds)',
    method: 'SHAC N / 2N',
    horizon: 'H = 16 (8×)',
    div: '0/5',
    ret: '259.2 / 256.6 ± 11.8',
    trig: '—',
    note: 'Doubling batch to 2N yields no gain',
  },
  {
    benchmark: 'Brax Hopper (5 seeds)',
    method: 'Gate-FP3 (ours)',
    horizon: 'H = 16 (8×)',
    div: '0/5',
    ret: '291.89 ± 9.36',
    trig: '0.48',
    note: '+35.3 vs. SHAC 2N (5/5 vs. N), +30.6 to +41.9 vs. BPTT',
    highlight: true,
  },
];

export const BIBTEX_CITATION = `@misc{chen2026gatefp,
  title  = {Accurate Values, Wrong Gradients: Diagnosing and Gating Critic Errors in Short-Horizon Policy Optimization},
  author = {Shane Chen},
  year   = {2026},
  note   = {Carnegie Mellon University, 18-660 Optimization Course Project},
  url    = {https://18660-gate-fp.github.io}
}`;
