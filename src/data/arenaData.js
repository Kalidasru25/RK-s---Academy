export const pyqNumericals = [
  {
    id: 'pyq-1',
    unitId: 1,
    question: 'Two point charges of +2 μC and +3 μC are placed 0.3 m apart in vacuum (k = 9 × 10⁹ N·m²/C²). Find the magnitude of the electrostatic force between them (in N).',
    answer: 0.6,
    unit: 'N',
    tolerance: 0.02,
    steps: 'F = k|q₁q₂| / r² = (9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶) / (0.3)² = 0.054 / 0.09 = 0.6 N.'
  },
  {
    id: 'pyq-2',
    unitId: 2,
    question: 'A 12 V battery is connected across 4 Ω and 8 Ω resistors in series. Calculate the current flowing in the circuit (in A).',
    answer: 1,
    unit: 'A',
    tolerance: 0.02,
    steps: 'R_eq = 4 + 8 = 12 Ω. By Ohm’s law, I = V / R_eq = 12 / 12 = 1 A.'
  },
  {
    id: 'pyq-3',
    unitId: 3,
    question: 'A straight wire of length 0.5 m carries 4 A perpendicular to a uniform magnetic field of 0.2 T. Find the force acting on the wire (in N).',
    answer: 0.4,
    unit: 'N',
    tolerance: 0.02,
    steps: 'F = B I L sin 90° = 0.2 × 4 × 0.5 × 1 = 0.4 N.'
  },
  {
    id: 'pyq-4',
    unitId: 4,
    question: 'Magnetic flux through a single-turn coil decreases uniformly from 0.8 Wb to 0.2 Wb in 0.3 s. Find the magnitude of induced EMF (in V).',
    answer: 2,
    unit: 'V',
    tolerance: 0.05,
    steps: '|ε| = |ΔΦ / Δt| = |0.2 − 0.8| / 0.3 = 0.6 / 0.3 = 2 V.'
  },
  {
    id: 'pyq-5',
    unitId: 5,
    question: 'Calculate the vacuum wavelength (in m) of an electromagnetic wave with frequency 3 × 10⁸ Hz (c = 3 × 10⁸ m/s).',
    answer: 1,
    unit: 'm',
    tolerance: 0.02,
    steps: 'λ = c / f = (3 × 10⁸) / (3 × 10⁸) = 1 m.'
  },
  {
    id: 'pyq-6',
    unitId: 6,
    question: 'An object is placed 30 cm in front of a convex lens of focal length 15 cm. Find the image distance v (in cm).',
    answer: 30,
    unit: 'cm',
    tolerance: 0.5,
    steps: '1/v − 1/u = 1/f with u = −30 cm, f = +15 cm ⇒ 1/v = 1/15 − 1/30 = 1/30 ⇒ v = +30 cm.'
  },
  {
    id: 'pyq-7',
    unitId: 7,
    question: 'Photons of energy 4.2 eV strike a metal with work function 2.2 eV. Find the maximum kinetic energy of emitted photoelectrons (in eV).',
    answer: 2,
    unit: 'eV',
    tolerance: 0.05,
    steps: 'K_max = hν − φ₀ = 4.2 − 2.2 = 2.0 eV.'
  },
  {
    id: 'pyq-8',
    unitId: 8,
    question: 'Using E_n = −13.6 / n² eV for hydrogen, find the magnitude of energy of the n = 2 state (in eV).',
    answer: 3.4,
    unit: 'eV',
    tolerance: 0.05,
    steps: 'E₂ = −13.6 / 2² = −13.6 / 4 = −3.4 eV (magnitude = 3.4 eV).'
  },
  {
    id: 'pyq-9',
    unitId: 9,
    question: 'A silicon diode (0.7 V drop) in series with resistor R carries 20 mA from a 4.7 V DC supply. Find R (in Ω).',
    answer: 200,
    unit: 'Ω',
    tolerance: 2,
    steps: 'V_R = 4.7 − 0.7 = 4.0 V. R = V_R / I = 4.0 / 0.02 = 200 Ω.'
  }
]

export const bossQuiz = [
  {
    id: 'q-1',
    unitId: 1,
    prompt: 'What is the SI unit of electric field intensity?',
    options: ['Coulomb', 'N/C', 'Joule', 'Tesla'],
    answerIndex: 1,
    explanation: 'Electric field is force per unit charge, E = F/q, so its SI unit is N/C (equivalent to V/m).'
  },
  {
    id: 'q-2',
    unitId: 2,
    prompt: 'Kirchhoff’s junction rule (first law) is based on conservation of:',
    options: ['Energy', 'Momentum', 'Charge', 'Mass'],
    answerIndex: 2,
    explanation: 'Charge cannot accumulate at a junction in steady state, so total current in equals total current out.'
  },
  {
    id: 'q-3',
    unitId: 3,
    prompt: 'A charged particle moving parallel to a uniform magnetic field experiences a magnetic force of:',
    options: ['qvB', 'qvB/2', 'Zero', 'qE'],
    answerIndex: 2,
    explanation: 'F = qvB sin θ. When θ = 0° or 180°, sin θ = 0, so the magnetic force is zero.'
  },
  {
    id: 'q-4',
    unitId: 4,
    prompt: 'Lenz’s law is a direct consequence of the conservation of:',
    options: ['Charge', 'Energy', 'Angular momentum', 'Linear momentum'],
    answerIndex: 1,
    explanation: 'Induced current opposes the change producing it, requiring mechanical work to convert into electrical energy.'
  },
  {
    id: 'q-5',
    unitId: 5,
    prompt: 'Electromagnetic waves in free space are:',
    options: ['Longitudinal', 'Mechanical', 'Transverse', 'Stationary'],
    answerIndex: 2,
    explanation: 'Electric and magnetic fields oscillate perpendicular to each other and to the direction of propagation.'
  },
  {
    id: 'q-6',
    unitId: 6,
    prompt: 'Total internal reflection occurs when light travels from:',
    options: ['Rarer to denser medium', 'Denser to rarer medium (i > i_c)', 'Vacuum to glass', 'Any medium at 0° incidence'],
    answerIndex: 1,
    explanation: 'Both conditions must hold: denser-to-rarer travel and angle of incidence exceeding the critical angle.'
  },
  {
    id: 'q-7',
    unitId: 7,
    prompt: 'Above threshold frequency, doubling the intensity of incident light:',
    options: ['Doubles maximum kinetic energy', 'Doubles stopping potential', 'Doubles photoelectric current', 'Halves work function'],
    answerIndex: 2,
    explanation: 'Higher intensity means more photons per second, increasing the number of emitted photoelectrons per second.'
  },
  {
    id: 'q-8',
    unitId: 8,
    prompt: 'Which spectral series of hydrogen lies in the visible region?',
    options: ['Lyman', 'Balmer', 'Paschen', 'Brackett'],
    answerIndex: 1,
    explanation: 'Transitions terminating at n = 2 produce the Balmer series in the visible spectrum.'
  },
  {
    id: 'q-9',
    unitId: 9,
    prompt: 'A two-input NAND gate output is LOW (0) only when:',
    options: ['Both inputs are LOW (0)', 'Both inputs are HIGH (1)', 'Either input is HIGH (1)', 'At all times'],
    answerIndex: 1,
    explanation: 'NAND is the inverse of AND, so it outputs 0 only when both inputs are 1.'
  }
]

export const memoryPairs = [
  { id: 'm1', term: 'Electric Charge', match: 'Coulomb (C)' },
  { id: 'm2', term: 'Magnetic Flux', match: 'Weber (Wb)' },
  { id: 'm3', term: 'Capacitance', match: 'Farad (F)' },
  { id: 'm4', term: 'Resistance', match: 'Ohm (Ω)' },
  { id: 'm5', term: 'Magnetic Field', match: 'Tesla (T)' },
  { id: 'm6', term: 'Inductance', match: 'Henry (H)' }
]

export const memoryMaps = {
  1: {
    core: 'Electrostatics',
    branches: [
      { title: 'Electric Force', nodes: ['Coulomb’s Law', 'Superposition', 'Permittivity ε₀'] },
      { title: 'Electric Field', nodes: ['Gauss’s Law', 'Electric Dipole', 'Field Lines'] },
      { title: 'Potential & Capacitance', nodes: ['Equipotential Surfaces', 'Parallel Plate C = ε₀A/d', 'Energy U = ½CV²'] }
    ]
  },
  2: {
    core: 'Current Electricity',
    branches: [
      { title: 'Conduction', nodes: ['Drift Velocity', 'Ohm’s Law', 'Resistivity ρ'] },
      { title: 'Circuits', nodes: ['Series & Parallel', 'Internal Resistance', 'EMF vs Terminal V'] },
      { title: 'Analysis Tools', nodes: ['Kirchhoff’s Rules', 'Wheatstone Bridge', 'Meter Bridge'] }
    ]
  },
  3: {
    core: 'Magnetism',
    branches: [
      { title: 'Current Sources', nodes: ['Biot-Savart Law', 'Ampere’s Circuital Law', 'Solenoid Field'] },
      { title: 'Forces', nodes: ['Lorentz Force', 'Force on Wire F = BIL', 'Torque on Dipole'] },
      { title: 'Materials', nodes: ['Diamagnetic', 'Paramagnetic', 'Ferromagnetic'] }
    ]
  },
  4: {
    core: 'EMI & AC',
    branches: [
      { title: 'Induction Laws', nodes: ['Faraday’s Law', 'Lenz’s Law', 'Motional EMF'] },
      { title: 'Inductance', nodes: ['Self Inductance L', 'Mutual Inductance M', 'Transformers'] },
      { title: 'AC Circuits', nodes: ['RMS Values', 'LCR Impedance Z', 'Resonance Condition'] }
    ]
  },
  5: {
    core: 'EM Waves',
    branches: [
      { title: 'Origins', nodes: ['Displacement Current', 'Maxwell’s Equations', 'Accelerated Charges'] },
      { title: 'Properties', nodes: ['Transverse Nature', 'c = 1/√(μ₀ε₀)', 'E = cB'] },
      { title: 'Spectrum', nodes: ['Radio → Microwave → IR', 'Visible Light', 'UV → X-ray → Gamma'] }
    ]
  },
  6: {
    core: 'Optics',
    branches: [
      { title: 'Ray Optics', nodes: ['Snell’s Law', 'Total Internal Reflection', 'Lens Maker’s Formula'] },
      { title: 'Instruments', nodes: ['Simple & Compound Microscope', 'Astronomical Telescope', 'Prism Deviation'] },
      { title: 'Wave Optics', nodes: ['Huygens’ Principle', 'Young’s Double Slit', 'Single-Slit Diffraction'] }
    ]
  },
  7: {
    core: 'Dual Nature',
    branches: [
      { title: 'Photoelectric Effect', nodes: ['Threshold Frequency ν₀', 'Work Function φ₀', 'Stopping Potential V₀'] },
      { title: 'Einstein Equation', nodes: ['K_max = hν − φ₀', 'Photon Momentum p = h/λ', 'Intensity vs Frequency'] },
      { title: 'Matter Waves', nodes: ['de Broglie λ = h/p', 'Electron Wavelength', 'Wave-Particle Duality'] }
    ]
  },
  8: {
    core: 'Atoms & Nuclei',
    branches: [
      { title: 'Atomic Models', nodes: ['Rutherford Scattering', 'Bohr Postulates', 'Hydrogen Spectra'] },
      { title: 'Nuclear Structure', nodes: ['Mass Defect Δm', 'Binding Energy per Nucleon', 'Nuclear Density'] },
      { title: 'Nuclear Energy', nodes: ['Fission', 'Fusion', 'Mass-Energy E = mc²'] }
    ]
  },
  9: {
    core: 'Electronic Devices',
    branches: [
      { title: 'Semiconductors', nodes: ['Intrinsic vs Extrinsic', 'p-type & n-type', 'Energy Band Gap'] },
      { title: 'Diodes', nodes: ['p-n Junction Biasing', 'Half & Full Wave Rectifier', 'LED & Solar Cell'] },
      { title: 'Digital Logic', nodes: ['AND, OR, NOT', 'NAND, NOR (Universal)', 'Truth Tables'] }
    ]
  }
}

export const badgesList = [
  { id: 'first-spark', title: 'First Spark', requirement: 'Earn your first 25 XP', check: (s) => s.xp >= 25 },
  { id: 'recall-runner', title: 'Recall Runner', requirement: 'Flip 3 unique flashcards', check: (s) => s.flippedCards.length >= 3 },
  { id: 'numerical-solver', title: 'Numerical Solver', requirement: 'Solve 2 PYQ numericals', check: (s) => s.solvedPyqs.length >= 2 },
  { id: 'boss-challenger', title: 'Boss Challenger', requirement: 'Score 5+ on Boss Quiz', check: (s) => s.correctQuiz.length >= 5 },
  { id: 'quantum-matcher', title: 'Quantum Matcher', requirement: 'Complete Memory Match', check: (s) => s.memoryWins >= 1 },
  { id: 'map-explorer', title: 'Map Explorer', requirement: 'Inspect 3 unit memory maps', check: (s) => s.exploredMaps.length >= 3 }
]