export const pyqNumericals = [
  { id: 'pyq-1-1', unitId: 1, question: 'Two point charges +2 μC and +3 μC are 0.3 m apart in vacuum (k = 9 × 10⁹ N·m²/C²). Find electrostatic force (in N).', answer: 0.6, unit: 'N', tolerance: 0.02, steps: 'F = k|q₁q₂|/r² = (9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶) / (0.3)² = 0.054 / 0.09 = 0.6 N.' },
  { id: 'pyq-1-2', unitId: 1, question: 'A 10 μF capacitor is charged to 100 V. Calculate stored electrostatic energy (in mJ).', answer: 50, unit: 'mJ', tolerance: 1, steps: 'U = ½CV² = 0.5 × 10×10⁻⁶ × 100² = 0.05 J = 50 mJ.' },
  { id: 'pyq-1-3', unitId: 1, question: 'Work done moving a 4 μC charge across a 250 V potential difference (in mJ):', answer: 1, unit: 'mJ', tolerance: 0.05, steps: 'W = qV = 4×10⁻⁶ × 250 = 1×10⁻³ J = 1 mJ.' },

  { id: 'pyq-2-1', unitId: 2, question: 'A 12 V battery drives 4 Ω and 8 Ω resistors in series. Calculate the circuit current (in A).', answer: 1, unit: 'A', tolerance: 0.02, steps: 'R_eq = 4 + 8 = 12 Ω ⇒ I = V/R_eq = 12/12 = 1 A.' },
  { id: 'pyq-2-2', unitId: 2, question: 'A cell (E = 2.0 V, r = 0.5 Ω) feeds a 3.5 Ω external resistor. Find its terminal voltage (in V).', answer: 1.75, unit: 'V', tolerance: 0.03, steps: 'I = E/(R+r) = 2/4 = 0.5 A. V = E − Ir = 2.0 − 0.5×0.5 = 1.75 V.' },

  { id: 'pyq-3-1', unitId: 3, question: 'A 0.5 m straight wire carrying 4 A lies perpendicular to a 0.2 T field. Find the force (in N).', answer: 0.4, unit: 'N', tolerance: 0.02, steps: 'F = BIL sin 90° = 0.2 × 4 × 0.5 × 1 = 0.4 N.' },
  { id: 'pyq-3-2', unitId: 3, question: 'A 2 μC charge enters a 0.4 T field perpendicularly at 5 × 10³ m/s. Find the magnetic force (in mN).', answer: 4, unit: 'mN', tolerance: 0.1, steps: 'F = qvB = 2×10⁻⁶ × 5×10³ × 0.4 = 4×10⁻³ N = 4 mN.' },

  { id: 'pyq-4-1', unitId: 4, question: 'Flux through a single-turn coil drops from 0.8 Wb to 0.2 Wb in 0.3 s. Find |ε| (in V).', answer: 2, unit: 'V', tolerance: 0.05, steps: '|ε| = |ΔΦ/Δt| = |0.2 − 0.8|/0.3 = 0.6/0.3 = 2 V.' },
  { id: 'pyq-4-2', unitId: 4, question: 'An ideal transformer has N_p = 100, N_s = 500, and V_p = 40 V AC. Find secondary voltage V_s (in V).', answer: 200, unit: 'V', tolerance: 2, steps: 'V_s = V_p × (N_s/N_p) = 40 × (500/100) = 200 V.' },

  { id: 'pyq-5-1', unitId: 5, question: 'Find vacuum wavelength (in m) of an EM wave of frequency 3 × 10⁸ Hz (c = 3 × 10⁸ m/s).', answer: 1, unit: 'm', tolerance: 0.02, steps: 'λ = c/f = (3×10⁸)/(3×10⁸) = 1 m.' },
  { id: 'pyq-5-2', unitId: 5, question: 'An EM wave in vacuum has peak E₀ = 90 V/m. Find peak magnetic field B₀ (in nT).', answer: 300, unit: 'nT', tolerance: 5, steps: 'B₀ = E₀/c = 90/(3×10⁸) = 3×10⁻⁷ T = 300 nT.' },

  { id: 'pyq-6-1', unitId: 6, question: 'An object lies 30 cm before a convex lens (f = +15 cm). Find image distance v (in cm).', answer: 30, unit: 'cm', tolerance: 0.5, steps: '1/v = 1/f + 1/u = 1/15 − 1/30 = 1/30 ⇒ v = +30 cm.' },
  { id: 'pyq-6-2', unitId: 6, question: 'Calculate the power (in D) of a convex lens of focal length +25 cm.', answer: 4, unit: 'D', tolerance: 0.1, steps: 'f = +0.25 m ⇒ P = 1/f = 1/0.25 = +4 D.' },
  { id: 'pyq-6-3', unitId: 6, question: 'In YDSE, λ = 600 nm, D = 1 m, and slit spacing d = 0.6 mm. Find fringe width β (in mm).', answer: 1, unit: 'mm', tolerance: 0.05, steps: 'β = λD/d = (600×10⁻⁹ × 1)/(0.6×10⁻³) = 1×10⁻³ m = 1 mm.' },

  { id: 'pyq-7-1', unitId: 7, question: 'Photons of 4.2 eV hit a metal of work function 2.2 eV. Find K_max (in eV).', answer: 2, unit: 'eV', tolerance: 0.05, steps: 'K_max = hν − φ₀ = 4.2 − 2.2 = 2.0 eV.' },
  { id: 'pyq-7-2', unitId: 7, question: 'An electron accelerates from rest through 100 V. Find its de Broglie wavelength (in Å).', answer: 1.227, unit: 'Å', tolerance: 0.03, steps: 'λ = 12.27 / √V = 12.27 / √100 = 12.27 / 10 = 1.227 Å.' },

  { id: 'pyq-8-1', unitId: 8, question: 'Using E_n = −13.6/n² eV, find the energy magnitude of hydrogen’s n = 2 state (in eV).', answer: 3.4, unit: 'eV', tolerance: 0.05, steps: 'E₂ = −13.6/4 = −3.4 eV (magnitude = 3.4 eV).' },
  { id: 'pyq-8-2', unitId: 8, question: 'Find the photon energy (in eV) emitted when hydrogen drops from n = 3 to n = 2.', answer: 1.89, unit: 'eV', tolerance: 0.05, steps: 'E₃ = −1.51 eV, E₂ = −3.40 eV ⇒ ΔE = E₃ − E₂ = 1.89 eV.' },

  { id: 'pyq-9-1', unitId: 9, question: 'A Si diode (0.7 V drop) in series with R carries 20 mA from a 4.7 V supply. Find R (in Ω).', answer: 200, unit: 'Ω', tolerance: 2, steps: 'V_R = 4.7 − 0.7 = 4.0 V ⇒ R = 4.0 / 0.02 = 200 Ω.' },
  { id: 'pyq-9-2', unitId: 9, question: 'A forward-biased Si diode (0.7 V drop) and 250 Ω resistor connect across 5.7 V. Find current I (in mA).', answer: 20, unit: 'mA', tolerance: 0.5, steps: 'V_R = 5.7 − 0.7 = 5.0 V ⇒ I = 5.0 / 250 = 0.02 A = 20 mA.' }
]

export const bossQuiz = [
  { id: 'q-1-1', unitId: 1, prompt: 'What is the SI unit of electric field intensity?', options: ['Coulomb', 'N/C', 'Joule', 'Tesla'], answerIndex: 1, explanation: 'E = F/q gives N/C (also equal to V/m).' },
  { id: 'q-1-2', unitId: 1, prompt: 'Net electric flux through a closed surface enclosing an electric dipole (±q) is:', options: ['q/ε₀', '2q/ε₀', 'Zero', '−q/ε₀'], answerIndex: 2, explanation: 'Enclosed net charge is +q + (−q) = 0, so Φ = 0.' },
  { id: 'q-1-3', unitId: 1, prompt: 'The angle between electric field lines and an equipotential surface is:', options: ['0°', '45°', '90°', '180°'], answerIndex: 2, explanation: 'No work is done along an equipotential surface, so E ⊥ surface.' },
  { id: 'q-1-4', unitId: 1, prompt: 'Inserting dielectric K into an isolated parallel-plate capacitor makes C:', options: ['K times larger', 'K times smaller', 'Unchanged', 'Zero'], answerIndex: 0, explanation: 'C = Kε₀A/d scales directly with dielectric constant K.' },
  { id: 'q-1-5', unitId: 1, prompt: 'On the equatorial plane of an electric dipole, electric potential is:', options: ['kp/r²', '−kp/r²', 'Zero', '2kp/r³'], answerIndex: 2, explanation: 'Every equatorial point is equidistant from +q and −q, so potentials cancel.' },

  { id: 'q-2-1', unitId: 2, prompt: 'Kirchhoff’s junction rule is based on conservation of:', options: ['Energy', 'Momentum', 'Charge', 'Mass'], answerIndex: 2, explanation: 'Charge does not pile up at a junction in steady state.' },
  { id: 'q-2-2', unitId: 2, prompt: 'A wire stretched to double its length (same volume) has new resistance:', options: ['Half', 'Double', '4 times', 'Unchanged'], answerIndex: 2, explanation: 'L doubles and A halves, so R = ρL/A becomes 4R.' },
  { id: 'q-2-3', unitId: 2, prompt: 'As temperature rises, resistivity of a pure metal:', options: ['Decreases', 'Increases', 'Stays zero', 'Becomes negative'], answerIndex: 1, explanation: 'More lattice collisions lower relaxation time τ, raising ρ.' },
  { id: 'q-2-4', unitId: 2, prompt: 'A Wheatstone bridge is balanced when:', options: ['P/Q = R/S', 'P·Q = R·S', 'P + Q = R + S', 'P = 0'], answerIndex: 0, explanation: 'Zero galvanometer current holds when P/Q = R/S.' },

  { id: 'q-3-1', unitId: 3, prompt: 'A charge moving parallel to a uniform magnetic field experiences force:', options: ['qvB', 'qvB/2', 'Zero', 'qE'], answerIndex: 2, explanation: 'F = qvB sin 0° = 0.' },
  { id: 'q-3-2', unitId: 3, prompt: 'Magnetic field inside a long ideal solenoid carrying current I is:', options: ['μ₀nI', 'μ₀I/2r', 'Zero', 'μ₀I/n'], answerIndex: 0, explanation: 'Ampere’s law gives uniform B = μ₀nI inside.' },
  { id: 'q-3-3', unitId: 3, prompt: 'To convert a galvanometer into an ammeter, attach a:', options: ['High R in series', 'Low shunt R in parallel', 'Capacitor in series', 'Diode in parallel'], answerIndex: 1, explanation: 'A low parallel shunt diverts most current safely.' },
  { id: 'q-3-4', unitId: 3, prompt: 'Which material is weakly repelled by a magnet?', options: ['Ferromagnetic', 'Paramagnetic', 'Diamagnetic', 'Soft iron'], answerIndex: 2, explanation: 'Diamagnetic materials have small negative susceptibility χ.' },

  { id: 'q-4-1', unitId: 4, prompt: 'Lenz’s law follows directly from conservation of:', options: ['Charge', 'Energy', 'Angular momentum', 'Mass'], answerIndex: 1, explanation: 'Mechanical work overcomes opposing induced force to produce electrical energy.' },
  { id: 'q-4-2', unitId: 4, prompt: 'At resonance in a series LCR circuit, impedance Z equals:', options: ['X_L + X_C', 'R', 'Zero', '√(R² + X_L²)'], answerIndex: 1, explanation: 'X_L = X_C cancels reactance, leaving minimum Z = R.' },
  { id: 'q-4-3', unitId: 4, prompt: 'Power factor cos φ of a purely inductive AC circuit is:', options: ['1', '0.5', '0', '−1'], answerIndex: 2, explanation: 'Phase difference φ = 90°, so cos 90° = 0 (wattless current).' },
  { id: 'q-4-4', unitId: 4, prompt: 'A transformer works on the principle of:', options: ['Self induction', 'Mutual induction', 'Electrostatics', 'Photoelectric effect'], answerIndex: 1, explanation: 'Changing AC flux in the primary coil induces EMF in the secondary.' },

  { id: 'q-5-1', unitId: 5, prompt: 'Electromagnetic waves in free space are:', options: ['Longitudinal', 'Mechanical', 'Transverse', 'Stationary'], answerIndex: 2, explanation: 'E and B oscillate perpendicular to each other and to propagation.' },
  { id: 'q-5-2', unitId: 5, prompt: 'Speed of EM waves in vacuum equals:', options: ['√(μ₀ε₀)', '1/√(μ₀ε₀)', 'μ₀/ε₀', 'ε₀/μ₀'], answerIndex: 1, explanation: 'Maxwell’s equations give c = 1/√(μ₀ε₀).' },
  { id: 'q-5-3', unitId: 5, prompt: 'Which EM wave has the highest frequency?', options: ['Radio waves', 'Microwaves', 'X-rays', 'Gamma rays'], answerIndex: 3, explanation: 'Gamma rays have the shortest wavelength and highest frequency.' },
  { id: 'q-5-4', unitId: 5, prompt: 'Which EM wave is commonly used in TV remote controls?', options: ['Infrared', 'Ultraviolet', 'X-rays', 'Microwaves'], answerIndex: 0, explanation: 'Infrared LEDs transmit short-range remote control signals.' },

  { id: 'q-6-1', unitId: 6, prompt: 'Total internal reflection requires light travelling from:', options: ['Rarer to denser', 'Denser to rarer (i > i_c)', 'Vacuum to glass', '0° incidence'], answerIndex: 1, explanation: 'Both denser→rarer travel and i > i_c are mandatory.' },
  { id: 'q-6-2', unitId: 6, prompt: 'Which phenomenon proves light is a transverse wave?', options: ['Interference', 'Diffraction', 'Polarisation', 'Refraction'], answerIndex: 2, explanation: 'Only transverse waves can be polarised.' },
  { id: 'q-6-3', unitId: 6, prompt: 'In YDSE, doubling screen distance D makes fringe width β:', options: ['Half', 'Double', 'Four times', 'Unchanged'], answerIndex: 1, explanation: 'β = λD/d is directly proportional to D.' },
  { id: 'q-6-4', unitId: 6, prompt: 'SI unit of lens power is:', options: ['Metre', 'Dioptre (m⁻¹)', 'Candela', 'Lumen'], answerIndex: 1, explanation: 'P = 1/f with f in metres defines 1 Dioptre.' },
  { id: 'q-6-5', unitId: 6, prompt: 'At minimum deviation in a prism, incidence angle i equals:', options: ['0°', 'Angle of emergence e', 'Prism angle A', '90°'], answerIndex: 1, explanation: 'At δ_m, the ray travels symmetrically so i = e and r₁ = r₂ = A/2.' },

  { id: 'q-7-1', unitId: 7, prompt: 'Above threshold frequency, doubling light intensity:', options: ['Doubles K_max', 'Doubles stopping potential', 'Doubles photocurrent', 'Halves φ₀'], answerIndex: 2, explanation: 'More photons per second release more photoelectrons per second.' },
  { id: 'q-7-2', unitId: 7, prompt: 'Stopping potential depends on the incident light’s:', options: ['Intensity only', 'Frequency only', 'Surface area', 'Exposure time'], answerIndex: 1, explanation: 'eV₀ = hν − φ₀ depends only on frequency ν and the metal.' },
  { id: 'q-7-3', unitId: 7, prompt: 'de Broglie wavelength of a particle with momentum p is:', options: ['hp', 'h/p', 'p/h', 'h²/p'], answerIndex: 1, explanation: 'λ = h/p = h/(mv).' },
  { id: 'q-7-4', unitId: 7, prompt: 'Slope of the stopping potential V₀ vs frequency ν graph equals:', options: ['h', 'h/e', 'e/h', 'φ₀/e'], answerIndex: 1, explanation: 'Rearranging eV₀ = hν − φ₀ gives V₀ = (h/e)ν − φ₀/e.' },

  { id: 'q-8-1', unitId: 8, prompt: 'Which hydrogen spectral series lies in the visible region?', options: ['Lyman', 'Balmer', 'Paschen', 'Brackett'], answerIndex: 1, explanation: 'Transitions ending at n = 2 form the visible Balmer series.' },
  { id: 'q-8-2', unitId: 8, prompt: 'Shortest wavelength in any spectral series occurs for:', options: ['n₁+1 → n₁', 'n = ∞ → n₁', 'n = 2 → 1', 'n = 3 → 2'], answerIndex: 1, explanation: 'Largest ΔE (from ∞ to n₁) emits the shortest wavelength photon.' },
  { id: 'q-8-3', unitId: 8, prompt: 'Nuclear density scales with mass number A as:', options: ['A¹', 'A^(1/3)', 'A⁰ (constant)', 'A^(−1)'], answerIndex: 2, explanation: 'Volume ∝ A cancels mass ∝ A, giving constant density.' },
  { id: 'q-8-4', unitId: 8, prompt: 'Maximum binding energy per nucleon (~8.8 MeV) is near:', options: ['H-1', 'He-4', 'Fe-56', 'U-235'], answerIndex: 2, explanation: 'Fe-56 sits at the peak of the binding energy curve.' },

  { id: 'q-9-1', unitId: 9, prompt: 'A two-input NAND gate output is LOW (0) only when:', options: ['Both inputs are 0', 'Both inputs are 1', 'Either input is 1', 'Always'], answerIndex: 1, explanation: 'NAND inverts AND, so output is 0 only for (1, 1).' },
  { id: 'q-9-2', unitId: 9, prompt: 'Adding pentavalent Phosphorus to Silicon produces:', options: ['p-type', 'n-type', 'Intrinsic', 'Insulator'], answerIndex: 1, explanation: 'Group-15 donors supply extra free electrons (n-type).' },
  { id: 'q-9-3', unitId: 9, prompt: 'Full-wave rectifier output ripple frequency for 50 Hz AC is:', options: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'], answerIndex: 2, explanation: 'Both half-cycles invert to the same polarity, doubling frequency to 2f.' },
  { id: 'q-9-4', unitId: 9, prompt: 'Knee voltage of a forward-biased silicon p-n junction is about:', options: ['0.3 V', '0.7 V', '2.5 V', '5.0 V'], answerIndex: 1, explanation: 'Silicon ~0.7 V; Germanium ~0.3 V.' }
]

export const memoryPairs = [
  { id: 'm1-1', unitId: 1, term: 'Electric Charge', match: 'Coulomb (C)' },
  { id: 'm1-2', unitId: 1, term: 'Capacitance', match: 'Farad (F)' },
  { id: 'm1-3', unitId: 1, term: 'Electric Field E', match: 'N/C or V/m' },
  { id: 'm1-4', unitId: 1, term: 'Electric Flux Φ', match: 'N·m²/C' },

  { id: 'm2-1', unitId: 2, term: 'Resistance R', match: 'Ohm (Ω)' },
  { id: 'm2-2', unitId: 2, term: 'Resistivity ρ', match: 'Ω·m' },
  { id: 'm2-3', unitId: 2, term: 'Junction Rule', match: 'Charge Conserved' },
  { id: 'm2-4', unitId: 2, term: 'Loop Rule', match: 'Energy Conserved' },

  { id: 'm3-1', unitId: 3, term: 'Magnetic Field B', match: 'Tesla (T)' },
  { id: 'm3-2', unitId: 3, term: 'Magnetic Flux Φ', match: 'Weber (Wb)' },
  { id: 'm3-3', unitId: 3, term: 'Ammeter Fix', match: 'Shunt in Parallel' },
  { id: 'm3-4', unitId: 3, term: 'Diamagnetic χ', match: 'Small Negative' },

  { id: 'm4-1', unitId: 4, term: 'Inductance L', match: 'Henry (H)' },
  { id: 'm4-2', unitId: 4, term: 'Lenz’s Law', match: 'Energy Conserved' },
  { id: 'm4-3', unitId: 4, term: 'Resonance Z', match: 'Equals R' },
  { id: 'm4-4', unitId: 4, term: 'I_rms', match: 'I₀ / √2' },

  { id: 'm5-1', unitId: 5, term: 'Speed of Light c', match: '1/√(μ₀ε₀)' },
  { id: 'm5-2', unitId: 5, term: 'E₀ / B₀', match: 'c' },
  { id: 'm5-3', unitId: 5, term: 'TV Remote', match: 'Infrared' },
  { id: 'm5-4', unitId: 5, term: 'Shortest λ', match: 'Gamma Rays' },

  { id: 'm6-1', unitId: 6, term: 'Lens Power', match: 'Dioptre (m⁻¹)' },
  { id: 'm6-2', unitId: 6, term: 'Fringe Width β', match: 'λD / d' },
  { id: 'm6-3', unitId: 6, term: 'Brewster’s Law', match: 'n = tan i_p' },
  { id: 'm6-4', unitId: 6, term: 'Transverse Proof', match: 'Polarisation' },

  { id: 'm7-1', unitId: 7, term: 'Einstein Eqn', match: 'hν − φ₀' },
  { id: 'm7-2', unitId: 7, term: 'V₀ vs ν Slope', match: 'h / e' },
  { id: 'm7-3', unitId: 7, term: 'de Broglie λ', match: 'h / p' },
  { id: 'm7-4', unitId: 7, term: 'Photocurrent ∝', match: 'Intensity' },

  { id: 'm8-1', unitId: 8, term: 'Bohr L = mvr', match: 'nh / 2π' },
  { id: 'm8-2', unitId: 8, term: 'Balmer Series', match: 'Visible Region' },
  { id: 'm8-3', unitId: 8, term: 'Max BE/Nucleon', match: 'Fe-56 (~8.8 MeV)' },
  { id: 'm8-4', unitId: 8, term: '1 u Energy', match: '931.5 MeV' },

  { id: 'm9-1', unitId: 9, term: 'Si Knee Voltage', match: '~0.7 V' },
  { id: 'm9-2', unitId: 9, term: 'Pentavalent', match: 'n-type Donor' },
  { id: 'm9-3', unitId: 9, term: 'Full-Wave Ripple', match: '2 × f_in' },
  { id: 'm9-4', unitId: 9, term: 'Universal Gates', match: 'NAND & NOR' }
]

export const memoryMaps = {
  1: {
    core: 'Electrostatics',
    topics: [
      { id: 'mm-1-1', title: 'Coulomb & Gauss’s Law', formula: 'F = k|q₁q₂|/r²  |  Φ = q_enc / ε₀', summary: 'Electric flux depends only on enclosed net charge, not shape or size of the Gaussian surface.', chips: ['Equipotential ⊥ E', 'Zero flux for dipole'], trap: 'Charges outside a Gaussian surface contribute ZERO net flux — only charges strictly inside count.' },
      { id: 'mm-1-2', title: 'Electric Dipole & Potential', formula: 'V_eq = 0  |  E_axial = 2kp/r³  |  E_eq = kp/r³', summary: 'Equatorial potential is zero everywhere while equatorial field is non-zero and antiparallel to p.', chips: ['Torque τ = pE sin θ', 'V scalar, E vector'], trap: 'Students often assume V = 0 means E = 0 — at a dipole’s equator V = 0 yet E = kp/r³!' },
      { id: 'mm-1-3', title: 'Capacitors & Dielectrics', formula: 'C = Kε₀A/d  |  U = ½CV² = Q²/2C', summary: 'Parallel adds C; series adds 1/C — the exact opposite of resistors.', chips: ['Battery disconnected: Q fixed', 'Battery connected: V fixed'], trap: 'Inserting dielectric K with battery disconnected lowers V (V/K) and energy (U/K), whereas keeping battery attached raises U (KU).' }
    ]
  },
  2: {
    core: 'Current Electricity',
    topics: [
      { id: 'mm-2-1', title: 'Ohm’s Law & Wire Stretching', formula: 'R = ρL/A  |  V = E − Ir  |  I = neAv_d', summary: 'Resistivity ρ is an intrinsic material property; stretching a wire by factor n multiplies R by n².', chips: ['Metals: α > 0', 'Semiconductors: α < 0'], trap: 'Only stretching at constant volume gives R′ = n²R; simply cutting a wire halves R!' },
      { id: 'mm-2-2', title: 'Kirchhoff & Bridge Rules', formula: 'ΣI = 0 (Charge)  |  ΣV = 0 (Energy)  |  P/Q = R/S', summary: 'Sign convention matters more than algebra: drop −IR moving with current, rise +E crossing − to +.', chips: ['Null deflection = zero current', 'Meter bridge uses L/(100−L)'], trap: 'Swap E = V + Ir when charging vs discharging: during charging, terminal voltage V = E + Ir exceeds EMF!' }
    ]
  },
  3: {
    core: 'Magnetism',
    topics: [
      { id: 'mm-3-1', title: 'Lorentz Force & Solenoid', formula: 'F = qvB sin θ  |  F = BIL sin θ  |  B = μ₀nI', summary: 'A magnetic field cannot change a charge’s speed or kinetic energy — it only deflects its velocity.', chips: ['Parallel v ⇒ F = 0', 'Work done by B = 0'], trap: 'Uniform magnetic field curves a charged particle into a circle (θ = 90°) or helix (0° < θ < 90°), never a parabola.' },
      { id: 'mm-3-2', title: 'Meters & Magnetic Matter', formula: 'S = I_g G / (I − I_g)  |  R = (V/I_g) − G', summary: 'Convert galvanometer with a small parallel shunt for ammeter and a large series resistance for voltmeter.', chips: ['Ideal ammeter R = 0', 'Ideal voltmeter R = ∞'], trap: 'Diamagnetic susceptibility is small and negative (repelled by magnets); paramagnetic is small positive.' }
    ]
  },
  4: {
    core: 'EMI & AC',
    topics: [
      { id: 'mm-4-1', title: 'Faraday, Lenz & Transformers', formula: '|ε| = N|ΔΦ/Δt|  |  V_s/V_p = N_s/N_p', summary: 'Lenz’s negative sign embodies energy conservation; transformers rely on alternating flux.', chips: ['Motional EMF ε = Blv', 'DC burns transformer coil'], trap: 'For steady DC input, ΔΦ/Δt = 0 so a transformer gives zero secondary output!' },
      { id: 'mm-4-2', title: 'Series LCR & Resonance', formula: 'Z = √(R² + (X_L−X_C)²)  |  f₀ = 1/2π√(LC)', summary: 'At resonance impedance drops to minimum R, current peaks, and power factor cos φ = 1.', chips: ['P_avg = V_rms I_rms cos φ', 'I_rms = I₀/√2'], trap: 'Pure inductor or pure capacitor consumes zero average AC power because φ = 90° (cos φ = 0).' }
    ]
  },
  5: {
    core: 'EM Waves',
    topics: [
      { id: 'mm-5-1', title: 'Maxwell & Wave Propagation', formula: 'c = 1/√(μ₀ε₀) = E₀/B₀  |  I_d = ε₀ dΦ_E/dt', summary: 'Electric and magnetic fields oscillate in phase, mutually perpendicular, and perpendicular to velocity.', chips: ['No medium needed', 'Direction = E × B'], trap: 'E and B reach zero and peak together (phase difference 0°), NOT 90°!' },
      { id: 'mm-5-2', title: 'EM Spectrum Shortcuts', formula: 'Radio → Micro → IR → Vis → UV → X → Gamma', summary: 'Every band travels at speed c in vacuum; only wavelength λ and frequency f change.', chips: ['Ozone absorbs UV', 'Gamma = highest energy'], trap: 'In vacuum all EM waves have the exact same speed (3 × 10⁸ m/s) regardless of wavelength.' }
    ]
  },
  6: {
    core: 'Optics',
    topics: [
      { id: 'mm-6-1', title: 'Snell, TIR & Lenses', formula: '1/v − 1/u = 1/f  |  P = 1/f(m)  |  sin i_c = 1/n', summary: 'Cartesian sign convention: object distance u is always negative; convex f is positive, concave f is negative.', chips: ['TIR: denser → rarer & i > i_c', 'Optical fibres use TIR'], trap: 'Convert focal length from cm to metres before using P = 1/f — otherwise your power is off by 100×!' },
      { id: 'mm-6-2', title: 'Prism Deviation', formula: 'A + δ = i + e  |  At δ_m: i = e, r = A/2', summary: 'Minimum deviation makes the refracted ray inside an equilateral prism parallel to its base.', chips: ['n = sin((A+δ_m)/2)/sin(A/2)', 'Violet bends most'], trap: 'Red bends least (lowest n) and violet bends most (highest n) in glass dispersion.' },
      { id: 'mm-6-3', title: 'YDSE & Polarisation', formula: 'β = λD/d  |  n = tan i_p  |  I = I₀ cos²θ', summary: 'Submerging YDSE in water lowers λ → λ/n, shrinking fringe width β.', chips: ['Path diff Δx = mλ (bright)', 'Polarisation ⇒ transverse'], trap: 'Only polarisation proves light is transverse — interference and diffraction occur in sound waves too!' }
    ]
  },
  7: {
    core: 'Dual Nature',
    topics: [
      { id: 'mm-7-1', title: 'Photoelectric Laws & Graphs', formula: 'eV₀ = hν − φ₀  |  Slope(V₀ vs ν) = h/e', summary: 'Intensity scales photon count (current); frequency scales energy per photon (V₀ and K_max).', chips: ['Instantaneous emission', 'Threshold ν₀ = φ₀/h'], trap: 'Increasing light intensity below threshold frequency produces ZERO electrons regardless of brightness!' },
      { id: 'mm-7-2', title: 'de Broglie Matter Waves', formula: 'λ = h/p = h/√(2mK)  |  λ_e = 12.27/√V Å', summary: 'Heavier particles at equal kinetic energy have shorter wavelengths (λ ∝ 1/√m).', chips: ['Neutral particles obey too', 'p = E/c for photons'], trap: 'Use 12.27/√V Å ONLY for electrons — protons and alpha particles have much larger mass!' }
    ]
  },
  8: {
    core: 'Atoms & Nuclei',
    topics: [
      { id: 'mm-8-1', title: 'Bohr Atom & Nuclear Force', formula: 'r_n ∝ n²  |  v_n ∝ 1/n  |  E_n = −13.6/n² eV', summary: 'Fe-56 has max BE/nucleon (~8.8 MeV). Strong nuclear force is short-range, charge-independent & saturates.', chips: ['Fission splits heavy U-235', 'Solar energy = H → He Fusion'], trap: 'SHORTEST wavelength of a spectral series means MAXIMUM photon energy (n₂ = ∞ → n₁)!' },
      { id: 'mm-8-2', title: 'Hydrogen Spectral Series', formula: '1/λ = R(1/n₁² − 1/n₂²)', summary: 'Lyman (n₁=1) is UV, Balmer (n₁=2) is Visible, Paschen (n₁=3) onward are Infrared.', chips: ['Hα = 3→2 (longest Balmer)', 'Series limit = ∞→n₁'], trap: 'Don’t confuse series limit (shortest λ, highest energy) with first line (longest λ, lowest energy).' },
      { id: 'mm-8-3', title: 'Nuclear Size & Mass Defect', formula: 'R = R₀ A^(1/3)  |  BE = Δm × 931.5 MeV', summary: 'Total nuclear mass is slightly less than constituent nucleons; missing mass converts to binding energy.', chips: ['Density independent of A', '1 u = 931.5 MeV/c²'], trap: 'Nuclear radius grows as cube root A^(1/3), NOT linearly with mass number A!' }
    ]
  },
  9: {
    core: 'Electronic Devices',
    topics: [
      { id: 'mm-9-1', title: 'Semiconductors & p-n Diodes', formula: 'V_Si ≈ 0.7 V  |  V_Ge ≈ 0.3 V  |  R = (V_s − V_d)/I', summary: 'Forward bias shrinks the depletion layer; reverse bias widens it and blocks majority carriers.', chips: ['p-type: holes majority', 'n-type: electrons majority'], trap: 'Both p-type and n-type semiconductors remain electrically NEUTRAL overall — doping adds no net charge!' },
      { id: 'mm-9-2', title: 'Rectifiers & Logic Gates', formula: 'f_full = 2f_in  |  NAND=(AB)′  |  NOR=(A+B)′', summary: 'Full-wave rectifiers double ripple frequency; NAND and NOR act as universal building blocks.', chips: ['AND = 1 only at (1,1)', 'OR = 0 only at (0,0)'], trap: 'Remember: a 50 Hz AC line feeds a 100 Hz ripple out of a full-wave rectifier, NOT 50 Hz!' }
    ]
  }
}

export const badgesList = [
  { id: 'first-spark', title: 'First Spark', requirement: 'Earn your first 25 XP', check: (s) => s.xp >= 25 },
  { id: 'recall-runner', title: 'Recall Runner', requirement: 'Flip 4 unique flashcards', check: (s) => s.flippedCards.length >= 4 },
  { id: 'numerical-solver', title: 'Numerical Solver', requirement: 'Solve 3 PYQ numericals', check: (s) => s.solvedPyqs.length >= 3 },
  { id: 'boss-challenger', title: 'Boss Challenger', requirement: 'Answer 6+ Boss Quiz MCQs', check: (s) => s.correctQuiz.length >= 6 },
  { id: 'quantum-matcher', title: 'Quantum Matcher', requirement: 'Win 1 unit Memory Match', check: (s) => s.memoryWins >= 1 },
  { id: 'map-explorer', title: 'Map Explorer', requirement: 'Open 3 unit Memory Maps', check: (s) => s.exploredMaps.length >= 3 }
]