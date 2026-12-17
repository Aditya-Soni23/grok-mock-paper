import type { Question } from "./types";

const r = String.raw;

export const physics: Question[] = [
  {
    id: "P1",
    subject: "Physics",
    section: "A",
    difficulty: "easy",
    chapter: "Units and measurements",
    concept: "Maximum percentage error in a derived quantity",
    confidence: "High",
    reasoning:
      "Error analysis is a near-permanent one-question slot (about 4.8% of 2026 Physics, present in both sessions). NTA keeps it short and formula-driven.",
    stem: r`The percentage errors in the measurement of mass and radius of a uniform solid sphere are $2\%$ and $1\%$ respectively. The maximum percentage error in the calculated density is`,
    choices: [
      { id: "A", text: r`$3\%$` },
      { id: "B", text: r`$4\%$` },
      { id: "C", text: r`$5\%$` },
      { id: "D", text: r`$6\%$` },
    ],
    answer: "C",
    solution: r`Density $\rho = m/(\tfrac{4}{3}\pi r^{3})$, so
$$\frac{\Delta\rho}{\rho}\times 100 = \left(\frac{\Delta m}{m}+3\frac{\Delta r}{r}\right)\times 100 = (2+3\times 1)\% = 5\%.$$
The constant factors do not contribute. Answer: **C**.`,
  },
  {
    id: "P2",
    subject: "Physics",
    section: "A",
    difficulty: "difficult",
    chapter: "Kinematics",
    concept: "Distance versus displacement under constant deceleration",
    confidence: "Medium",
    reasoning:
      "Kinematics stayed near one question a shift in 2026 (21 questions across both sessions). NTA increasingly asks distance, not displacement, once the velocity reverses.",
    stem: r`A particle starts from the origin with velocity $4\,\mathrm{m\,s^{-1}}$ along the positive $x$-axis. Its acceleration is constant and equal to $-2\,\mathrm{m\,s^{-2}}$. The distance travelled in the first $4\,\mathrm{s}$ is`,
    choices: [
      { id: "A", text: r`$0\,\mathrm{m}$` },
      { id: "B", text: r`$4\,\mathrm{m}$` },
      { id: "C", text: r`$8\,\mathrm{m}$` },
      { id: "D", text: r`$16\,\mathrm{m}$` },
    ],
    answer: "C",
    solution: r`Velocity becomes zero at $t = u/|a| = 4/2 = 2\,\mathrm{s}$.
Displacement in those $2\,\mathrm{s}$:
$$s_1 = ut+\tfrac12 at^{2} = 4(2)+\tfrac12(-2)(4) = 4\,\mathrm{m}.$$
In the next $2\,\mathrm{s}$ the particle starts from rest and moves in the negative direction:
$$|s_2| = \tfrac12(2)(2)^{2} = 4\,\mathrm{m}.$$
Distance is $4+4 = 8\,\mathrm{m}$. The net displacement is zero, which is option A — the trap. Answer: **C**.`,
  },
  {
    id: "P3",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Laws of motion",
    concept: "Newton’s second law along a smooth incline",
    confidence: "Medium",
    reasoning:
      "Laws of motion produced about 18 questions across JEE Main 2026. A single-force incline with a required acceleration is the usual one-step application, not a multi-pulley puzzle.",
    stem: r`A block of mass $2\,\mathrm{kg}$ lies on a smooth incline of angle $30^{\circ}$. The force that must be applied up the incline so that the block accelerates up the incline at $2\,\mathrm{m\,s^{-2}}$ is ($g = 10\,\mathrm{m\,s^{-2}}$)`,
    choices: [
      { id: "A", text: r`$10\,\mathrm{N}$` },
      { id: "B", text: r`$12\,\mathrm{N}$` },
      { id: "C", text: r`$14\,\mathrm{N}$` },
      { id: "D", text: r`$24\,\mathrm{N}$` },
    ],
    answer: "C",
    solution: r`Component of weight down the incline is $mg\sin 30^{\circ} = 20\times\tfrac12 = 10\,\mathrm{N}$.
With $F$ up the incline,
$$F-10 = ma = 2\times 2 = 4 \Rightarrow F = 14\,\mathrm{N}.$$
Answer: **C**.`,
  },
  {
    id: "P4",
    subject: "Physics",
    section: "A",
    difficulty: "easy",
    chapter: "Work, energy and power",
    concept: "Energy stored in a spring converted to kinetic energy",
    confidence: "High",
    reasoning:
      "Work–energy is a stable mechanics subtopic. Spring energy to speed is short enough for an easy slot and has been repeated in modified numbers for years.",
    stem: r`A spring of force constant $200\,\mathrm{N\,m^{-1}}$ is compressed by $10\,\mathrm{cm}$ and released. A mass of $0.5\,\mathrm{kg}$ is attached to the free end and the other end of the spring is fixed. The maximum speed of the mass is`,
    choices: [
      { id: "A", text: r`$1\,\mathrm{m\,s^{-1}}$` },
      { id: "B", text: r`$2\,\mathrm{m\,s^{-1}}$` },
      { id: "C", text: r`$4\,\mathrm{m\,s^{-1}}$` },
      { id: "D", text: r`$10\,\mathrm{m\,s^{-1}}$` },
    ],
    answer: "B",
    solution: r`$\tfrac12 kx^{2} = \tfrac12 mv^{2}$, so
$$v = x\sqrt{k/m} = 0.1\sqrt{200/0.5} = 0.1\sqrt{400} = 2\,\mathrm{m\,s^{-1}}.$$
Answer: **B**.`,
  },
  {
    id: "P5",
    subject: "Physics",
    section: "A",
    difficulty: "difficult",
    chapter: "Rotational motion",
    concept: "Rolling without slipping; time ratio on an incline",
    confidence: "High",
    reasoning:
      "Rotation was stronger in January 2026 (about 1.6 questions a shift) than in April (about 1.1), but it has not dropped out. Comparing two objects via $1+I/MR^{2}$ is the standard NTA form.",
    stem: r`A thin ring and a solid sphere, of the same mass and the same radius, are released from rest at the top of a fixed rough incline. Both roll without slipping. The ratio of the time taken by the ring to the time taken by the solid sphere to reach the bottom is`,
    choices: [
      { id: "A", text: r`$\sqrt{10/7}$` },
      { id: "B", text: r`$\sqrt{7/10}$` },
      { id: "C", text: r`$7/5$` },
      { id: "D", text: r`$5/7$` },
    ],
    answer: "A",
    solution: r`For rolling without slipping, $a = g\sin\theta/(1+k)$ where $k = I/MR^{2}$.
Ring: $k=1$. Solid sphere: $k=2/5$.
Time down a fixed length satisfies $t\propto 1/\sqrt{a}\propto\sqrt{1+k}$.
$$\frac{t_{\text{ring}}}{t_{\text{sphere}}} = \sqrt{\frac{2}{7/5}} = \sqrt{\frac{10}{7}}.$$
Answer: **A**.`,
  },
  {
    id: "P6",
    subject: "Physics",
    section: "A",
    difficulty: "easy",
    chapter: "Gravitation",
    concept: "Change in gravitational potential energy",
    confidence: "Medium",
    reasoning:
      "Gravitation is no longer a two-question chapter, but one potential-energy or escape-speed item still appears often enough to keep a single easy slot. It is not safe to drop the chapter entirely.",
    stem: r`The gravitational potential energy of a body of mass $m$ on the surface of the Earth (mass $M$, radius $R$) is $-GMm/R$. The minimum energy required to move the body from the surface to a height $R$ above the surface is`,
    choices: [
      { id: "A", text: r`$GMm/R$` },
      { id: "B", text: r`$GMm/(2R)$` },
      { id: "C", text: r`$GMm/(4R)$` },
      { id: "D", text: r`$2GMm/R$` },
    ],
    answer: "B",
    solution: r`At height $R$ the distance from the centre is $2R$, so
$$U = -\frac{GMm}{2R}.$$
Energy required is
$$\Delta U = -\frac{GMm}{2R}-\left(-\frac{GMm}{R}\right) = \frac{GMm}{2R}.$$
Answer: **B**.`,
  },
  {
    id: "P7",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Properties of solids and liquids",
    concept: "Young’s modulus; elongation ratio",
    confidence: "High",
    reasoning:
      "Properties of solids and liquids was the clearest Physics riser inside 2026: about 1.7 questions a shift in January and about 2.4 in April (39 questions, 8.2% of Physics). Elasticity ratios are a favourite.",
    stem: r`Two wires of the same material have lengths in the ratio $1:2$ and radii in the ratio $2:1$. The same longitudinal force is applied to each. The ratio of the elongation of the first wire to that of the second wire is`,
    choices: [
      { id: "A", text: r`$1:2$` },
      { id: "B", text: r`$1:4$` },
      { id: "C", text: r`$1:8$` },
      { id: "D", text: r`$2:1$` },
    ],
    answer: "C",
    solution: r`$\Delta L = FL/(AY)$ and $A\propto r^{2}$, with $Y$ and $F$ the same, so $\Delta L\propto L/r^{2}$.
$$\frac{\Delta L_1}{\Delta L_2} = \frac{L_1}{L_2}\cdot\left(\frac{r_2}{r_1}\right)^{2} = \frac{1}{2}\cdot\left(\frac{1}{2}\right)^{2} = \frac{1}{8}.$$
Answer: **C**.`,
  },
  {
    id: "P8",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Properties of solids and liquids",
    concept: "Continuity and Bernoulli’s equation in a horizontal pipe",
    confidence: "High",
    reasoning:
      "A second fluids item matches the 2026 rise in this unit. Horizontal Bernoulli plus continuity is the calculation NTA actually sets; vertical manometer variants are the usual modification.",
    stem: r`Water flows through a horizontal pipe. Where the cross-section is $4\,\mathrm{cm}^{2}$ the speed is $2\,\mathrm{m\,s^{-1}}$ and the pressure is $1.0\times 10^{5}\,\mathrm{Pa}$. The pressure where the cross-section is $1\,\mathrm{cm}^{2}$ is ($\rho = 10^{3}\,\mathrm{kg\,m^{-3}}$)`,
    choices: [
      { id: "A", text: r`$0.7\times 10^{5}\,\mathrm{Pa}$` },
      { id: "B", text: r`$1.3\times 10^{5}\,\mathrm{Pa}$` },
      { id: "C", text: r`$1.0\times 10^{5}\,\mathrm{Pa}$` },
      { id: "D", text: r`$0.4\times 10^{5}\,\mathrm{Pa}$` },
    ],
    answer: "A",
    solution: r`Continuity: $4\times 2 = 1\times v_2$, so $v_2 = 8\,\mathrm{m\,s^{-1}}$.
Heights are equal, so
$$P_1-P_2 = \tfrac12\rho(v_2^{2}-v_1^{2}) = 500(64-4) = 3.0\times 10^{4}\,\mathrm{Pa}.$$
$$P_2 = 1.0\times 10^{5}-0.3\times 10^{5} = 0.7\times 10^{5}\,\mathrm{Pa}.$$
Answer: **A**.`,
  },
  {
    id: "P9",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Thermodynamics",
    concept: "Heat absorbed in an isobaric process for a monoatomic gas",
    confidence: "Medium",
    reasoning:
      "Thermodynamics held near 18 questions in 2026, about 0.9 a shift. $C_p$ versus $C_v$ is the recurring conceptual check; the numbers are kept to one step.",
    stem: r`One mole of an ideal monoatomic gas is heated from temperature $T$ to $2T$ at constant pressure. The heat absorbed by the gas is`,
    choices: [
      { id: "A", text: r`$RT$` },
      { id: "B", text: r`$\dfrac{3}{2}RT$` },
      { id: "C", text: r`$\dfrac{5}{2}RT$` },
      { id: "D", text: r`$\dfrac{7}{2}RT$` },
    ],
    answer: "C",
    solution: r`At constant pressure $Q = nC_p\Delta T$. For a monoatomic gas $C_p = \tfrac52 R$, $n=1$ and $\Delta T = T$, so
$$Q = \tfrac52 RT.$$
Option B is $\Delta U$, and option A is the work done. Answer: **C**.`,
  },
  {
    id: "P10",
    subject: "Physics",
    section: "A",
    difficulty: "easy",
    chapter: "Kinetic theory of gases",
    concept: "Dependence of rms speed on molar mass",
    confidence: "Medium",
    reasoning:
      "Kinetic theory eased from about 1.1 questions a shift in January 2026 to about 0.8 in April. One direct rms comparison is still the most plausible remnant; a heavy numerical on degrees of freedom is less likely.",
    stem: r`At the same temperature, the ratio of the rms speed of hydrogen molecules to the rms speed of oxygen molecules is`,
    choices: [
      { id: "A", text: r`$1:4$` },
      { id: "B", text: r`$4:1$` },
      { id: "C", text: r`$2:1$` },
      { id: "D", text: r`$1:2$` },
    ],
    answer: "B",
    solution: r`$v_{\mathrm{rms}}=\sqrt{3RT/M}$, so at the same $T$
$$\frac{v_{\mathrm{H_2}}}{v_{\mathrm{O_2}}} = \sqrt{\frac{M_{\mathrm{O_2}}}{M_{\mathrm{H_2}}}} = \sqrt{\frac{32}{2}} = 4.$$
Answer: **B**.`,
  },
  {
    id: "P11",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Oscillations and waves",
    concept: "Partition of energy in SHM",
    confidence: "High",
    reasoning:
      "Oscillations and waves produced 24 questions in 2026 (about 1.3 a shift) and did not swing between sessions. Energy at a stated fraction of amplitude is the usual SHM item.",
    stem: r`The total energy of a particle executing simple harmonic motion is $4\,\mathrm{J}$. Its kinetic energy at a displacement equal to half the amplitude is`,
    choices: [
      { id: "A", text: r`$1\,\mathrm{J}$` },
      { id: "B", text: r`$2\,\mathrm{J}$` },
      { id: "C", text: r`$3\,\mathrm{J}$` },
      { id: "D", text: r`$4\,\mathrm{J}$` },
    ],
    answer: "C",
    solution: r`Potential energy is $\tfrac12 k x^{2}$ and total energy is $\tfrac12 kA^{2}$.
At $x = A/2$,
$$U = \tfrac14 E = 1\,\mathrm{J},\qquad K = E-U = 3\,\mathrm{J}.$$
Answer: **C**.`,
  },
  {
    id: "P12",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Oscillations and waves",
    concept: "Harmonics of a string fixed at both ends",
    confidence: "High",
    reasoning:
      "The same unit comfortably supports a second question. Standing waves on a string, rather than a long Doppler chain, match the 2024–26 preference for one clean formula.",
    stem: r`A string of length $60\,\mathrm{cm}$ is fixed at both ends. Waves travel on the string at $120\,\mathrm{m\,s^{-1}}$. The frequency of the second harmonic is`,
    choices: [
      { id: "A", text: r`$100\,\mathrm{Hz}$` },
      { id: "B", text: r`$200\,\mathrm{Hz}$` },
      { id: "C", text: r`$400\,\mathrm{Hz}$` },
      { id: "D", text: r`$50\,\mathrm{Hz}$` },
    ],
    answer: "B",
    solution: r`Fundamental: $f_1 = v/(2L) = 120/(2\times 0.60) = 100\,\mathrm{Hz}$.
Second harmonic: $f_2 = 2f_1 = 200\,\mathrm{Hz}$.
Answer: **B**.`,
  },
  {
    id: "P13",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Electrostatics",
    concept: "Point of zero electric potential for opposite charges",
    confidence: "High",
    reasoning:
      "Electrostatics was a stable core in 2026 (about 2.2 questions a shift in January and 1.9 in April; 8.2% of the year’s Physics). Zero potential, not zero field, is the distinction NTA likes to test.",
    stem: r`Charges $+2\,\mu\mathrm{C}$ and $-8\,\mu\mathrm{C}$ are placed $30\,\mathrm{cm}$ apart in vacuum. The point on the line segment joining them at which the electric potential is zero lies`,
    choices: [
      { id: "A", text: r`$6\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$` },
      { id: "B", text: r`$10\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$` },
      { id: "C", text: r`$15\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$` },
      { id: "D", text: r`$24\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$` },
    ],
    answer: "A",
    solution: r`Between the charges, with $x$ measured from $+2\,\mu\mathrm{C}$,
$$\frac{2}{x} = \frac{8}{0.30-x}.$$
$$2(0.30-x) = 8x \Rightarrow 0.60 = 10x \Rightarrow x = 0.06\,\mathrm{m} = 6\,\mathrm{cm}.$$
(The potential is also zero outside, on the side of the smaller charge, but that point is not on the segment joining them.) Answer: **A**.`,
  },
  {
    id: "P14",
    subject: "Physics",
    section: "A",
    difficulty: "difficult",
    chapter: "Optics",
    concept: "Intensity in Young’s experiment for a given path difference",
    confidence: "High",
    reasoning:
      "Optics was the heaviest Physics unit of 2024–26 (Edurack: 10.1% of Physics; 2026 shift averages near 3 questions, 56 questions in the year). Wave optics is inside almost every such paper. A path-difference intensity item is the realistic difficult variant.",
    stem: r`In Young’s double-slit experiment, the intensity of light reaching the screen from each slit alone is $I_0$. The intensity at a point where the path difference is $\lambda/6$ is`,
    choices: [
      { id: "A", text: r`$I_0$` },
      { id: "B", text: r`$2I_0$` },
      { id: "C", text: r`$3I_0$` },
      { id: "D", text: r`$4I_0$` },
    ],
    answer: "C",
    solution: r`Phase difference $\delta = (2\pi/\lambda)(\lambda/6) = \pi/3$.
$$I = 4I_0\cos^{2}(\delta/2) = 4I_0\cos^{2}(\pi/6) = 4I_0\left(\frac{\sqrt{3}}{2}\right)^{2} = 3I_0.$$
Answer: **C**.`,
  },
  {
    id: "P15",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Current electricity",
    concept: "Equivalent resistance of a triangular network",
    confidence: "Medium",
    reasoning:
      "Current electricity fell inside 2026, from about 1.6 questions a shift in January to about 0.9 in April, but the five-year share is still about 6%. One network, not a long Kirchhoff drill, fits a paper that has already cooled on this chapter.",
    stem: r`Three resistors, each of resistance $6\,\Omega$, are connected to form a triangle. The equivalent resistance between any two vertices is`,
    choices: [
      { id: "A", text: r`$2\,\Omega$` },
      { id: "B", text: r`$3\,\Omega$` },
      { id: "C", text: r`$4\,\Omega$` },
      { id: "D", text: r`$6\,\Omega$` },
    ],
    answer: "C",
    solution: r`Between two vertices, one resistor of $6\,\Omega$ is in parallel with the series combination of the other two ($12\,\Omega$).
$$R = \frac{6\times 12}{6+12} = 4\,\Omega.$$
Answer: **C**.`,
  },
  {
    id: "P16",
    subject: "Physics",
    section: "A",
    difficulty: "difficult",
    chapter: "Magnetic effects of current and magnetism",
    concept: "Cyclotron radius at equal kinetic energy",
    confidence: "High",
    reasoning:
      "Magnetism rose from about 1.2 to about 1.9 questions a shift between the 2026 sessions (29 questions, 6.1%). The equal-speed radius ratio is over-practised; equal kinetic energy is the modification that still catches the $m/q$ cancellation.",
    stem: r`A proton and an alpha particle, having the same kinetic energy, enter a uniform magnetic field perpendicular to their velocities. The ratio of the radii of their circular paths (proton : alpha particle) is`,
    choices: [
      { id: "A", text: r`$1:1$` },
      { id: "B", text: r`$1:2$` },
      { id: "C", text: r`$2:1$` },
      { id: "D", text: r`$1:4$` },
    ],
    answer: "A",
    solution: r`$r = mv/(qB) = \sqrt{2mK}/(qB)$.
Take $m_p = m$, $q_p = e$, $m_\alpha = 4m$, $q_\alpha = 2e$, and the same $K$.
$$r_p = \frac{\sqrt{2mK}}{eB},\qquad r_\alpha = \frac{\sqrt{8mK}}{2eB} = \frac{\sqrt{2mK}}{eB}.$$
Hence $r_p:r_\alpha = 1:1$. The familiar $1:2$ result is for equal speeds, not equal kinetic energies. Answer: **A**.`,
  },
  {
    id: "P17",
    subject: "Physics",
    section: "A",
    difficulty: "difficult",
    chapter: "Electromagnetic induction and alternating currents",
    concept: "Motional emf of a rod rotating in a magnetic field",
    confidence: "High",
    reasoning:
      "EMI and AC together contributed 25 questions in 2026 (about 1.3 a shift). A rotating rod is the standard step beyond $B\ell v$, and it is still inside the syllabus.",
    stem: r`A conducting rod of length $1\,\mathrm{m}$ rotates with constant angular speed $10\,\mathrm{rad\,s^{-1}}$ about one end, in a plane perpendicular to a uniform magnetic field of $0.2\,\mathrm{T}$. The emf induced between the ends of the rod is`,
    choices: [
      { id: "A", text: r`$0.5\,\mathrm{V}$` },
      { id: "B", text: r`$1\,\mathrm{V}$` },
      { id: "C", text: r`$2\,\mathrm{V}$` },
      { id: "D", text: r`$10\,\mathrm{V}$` },
    ],
    answer: "B",
    solution: r`A point at distance $x$ from the pivot has speed $\omega x$. 
$$\mathcal{E} = \int_0^L B\omega x\,dx = \tfrac12 B\omega L^{2} = \tfrac12(0.2)(10)(1)^{2} = 1\,\mathrm{V}.$$
Answer: **B**.`,
  },
  {
    id: "P18",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Electromagnetic induction and alternating currents",
    concept: "RMS current and frequency from a sinusoidal source",
    confidence: "High",
    reasoning:
      "The second EMI/AC slot is normally an AC definition trap: peak versus rms, and $\omega$ versus $f$. Both errors showed up across 2024–26 memory-based discussions.",
    stem: r`An alternating voltage $V = 200\sin(100\pi t)$, with $V$ in volts and $t$ in seconds, is applied across a $50\,\Omega$ resistor. The rms current and the frequency of the source are`,
    choices: [
      { id: "A", text: r`$2\sqrt{2}\,\mathrm{A}$, $50\,\mathrm{Hz}$` },
      { id: "B", text: r`$4\,\mathrm{A}$, $50\,\mathrm{Hz}$` },
      { id: "C", text: r`$2\sqrt{2}\,\mathrm{A}$, $100\,\mathrm{Hz}$` },
      { id: "D", text: r`$4\,\mathrm{A}$, $100\,\mathrm{Hz}$` },
    ],
    answer: "A",
    solution: r`$V_0 = 200\,\mathrm{V}$, so $V_{\mathrm{rms}} = 200/\sqrt{2} = 100\sqrt{2}\,\mathrm{V}$.
$$I_{\mathrm{rms}} = V_{\mathrm{rms}}/R = 100\sqrt{2}/50 = 2\sqrt{2}\,\mathrm{A}.$$
$$\omega = 100\pi = 2\pi f \Rightarrow f = 50\,\mathrm{Hz}.$$
Answer: **A**.`,
  },
  {
    id: "P19",
    subject: "Physics",
    section: "A",
    difficulty: "easy",
    chapter: "Electronic devices",
    concept: "n-type doping and charge neutrality",
    confidence: "High",
    reasoning:
      "Electronic devices accounted for 20 questions in 2026 (about 4.2% of Physics), close to one a shift. The neutrality of a doped specimen is the concept students miss after memorising ‘pentavalent means n-type’.",
    stem: r`A small amount of arsenic, a pentavalent impurity, is added to a crystal of pure silicon. Which statement is correct?`,
    choices: [
      { id: "A", text: "The crystal becomes p-type." },
      { id: "B", text: "The crystal becomes n-type and remains electrically neutral." },
      { id: "C", text: "The crystal becomes n-type and acquires a net negative charge." },
      { id: "D", text: "Holes become the majority carriers." },
    ],
    answer: "B",
    solution: r`Arsenic donates one extra electron per atom, so electrons are the majority carriers and the specimen is n-type.
Each arsenic atom that enters the lattice is itself neutral. No net charge is added to the crystal. Answer: **B**.`,
  },
  {
    id: "P20",
    subject: "Physics",
    section: "A",
    difficulty: "moderate",
    chapter: "Optics",
    concept: "Image location for a concave mirror",
    confidence: "High",
    reasoning:
      "Ray optics shares the optics quota with wave optics. A single mirror calculation with a sign-convention trap (real image in front, not behind) is typical of the moderate band.",
    stem: r`An object is placed $15\,\mathrm{cm}$ in front of a concave mirror of focal length $10\,\mathrm{cm}$. The image is`,
    choices: [
      { id: "A", text: r`real, $30\,\mathrm{cm}$ in front of the mirror` },
      { id: "B", text: r`virtual, $30\,\mathrm{cm}$ behind the mirror` },
      { id: "C", text: r`real, $6\,\mathrm{cm}$ in front of the mirror` },
      { id: "D", text: r`real, $60\,\mathrm{cm}$ in front of the mirror` },
    ],
    answer: "A",
    solution: r`Using the Cartesian convention, $u = -15\,\mathrm{cm}$ and $f = -10\,\mathrm{cm}$.
$$\frac{1}{v} = \frac{1}{f}-\frac{1}{u} = -\frac{1}{10}-\frac{1}{-15} = -\frac{1}{10}+\frac{1}{15} = -\frac{1}{30}.$$
$v = -30\,\mathrm{cm}$: the image is real and $30\,\mathrm{cm}$ in front of the mirror. Answer: **A**.`,
  },
  {
    id: "P21",
    subject: "Physics",
    section: "B",
    difficulty: "moderate",
    chapter: "Electrostatics",
    concept: "Energy after charge is shared by two capacitors",
    confidence: "High",
    reasoning:
      "Capacitor energy is a reliable integer numerical and sits inside the electrostatics quota. NTA has used the ‘equal capacitors, energy halves’ idea many times with changed values.",
    stem: r`A $4\,\mu\mathrm{F}$ capacitor is charged to $100\,\mathrm{V}$ and then connected across an uncharged capacitor of $4\,\mu\mathrm{F}$. The final electrostatic energy stored in the combination, in millijoules, is`,
    answer: "10",
    solution: r`Initial charge $Q = CV = 4\times 10^{-6}\times 100 = 4\times 10^{-4}\,\mathrm{C}$.
After connection the equivalent capacitance is $8\,\mu\mathrm{F}$ and the voltage is $Q/C = 50\,\mathrm{V}$.
$$U = \tfrac12(8\times 10^{-6})(50)^{2} = 0.010\,\mathrm{J} = 10\,\mathrm{mJ}.$$
(The other $10\,\mathrm{mJ}$ is dissipated as heat and spark.) Answer: **10**.`,
  },
  {
    id: "P22",
    subject: "Physics",
    section: "B",
    difficulty: "moderate",
    chapter: "Current electricity",
    concept: "Power when a rated coil is reconnected",
    confidence: "Medium",
    reasoning:
      "A rated-heater reconstruction is long enough for Section B but still one idea. It replaces a second circuit-numerical now that current electricity’s per-shift count has dipped.",
    stem: r`A heating coil is rated $1000\,\mathrm{W}$, $200\,\mathrm{V}$. It is cut into two equal parts and those parts are connected in parallel across $200\,\mathrm{V}$. The power consumed, in kilowatts, is`,
    answer: "4",
    solution: r`Original resistance $R = V^{2}/P = 200^{2}/1000 = 40\,\Omega$.
Each half has resistance $20\,\Omega$. In parallel, $R_{\mathrm{eq}} = 10\,\Omega$.
$$P = V^{2}/R_{\mathrm{eq}} = 40000/10 = 4000\,\mathrm{W} = 4\,\mathrm{kW}.$$
Answer: **4**.`,
  },
  {
    id: "P23",
    subject: "Physics",
    section: "B",
    difficulty: "moderate",
    chapter: "Dual nature of matter and radiation",
    concept: "Threshold wavelength from the work function",
    confidence: "High",
    reasoning:
      "Dual nature held a flat 8 questions in each 2026 session. Threshold wavelength is the clean integer form; a graph-slope item is the other common form.",
    stem: r`The work function of a metal is $2.48\,\mathrm{eV}$. Its threshold wavelength, in nanometres, is ($hc = 1240\,\mathrm{eV\,nm}$)`,
    answer: "500",
    solution: r`At threshold, photon energy equals the work function.
$$\lambda_0 = \frac{hc}{\phi} = \frac{1240}{2.48} = 500\,\mathrm{nm}.$$
Answer: **500**.`,
  },
  {
    id: "P24",
    subject: "Physics",
    section: "B",
    difficulty: "moderate",
    chapter: "Atoms and nuclei",
    concept: "Time for a stated fraction to decay",
    confidence: "High",
    reasoning:
      "Atoms and nuclei contributed 24 questions in 2026 (5.1% of Physics). A half-life fraction is the most stable numerical in the unit and is distinct from the photoelectric item.",
    stem: r`The half-life of a radioactive isotope is $12$ hours. The time, in hours, in which $87.5\%$ of a fresh sample of the isotope decays is`,
    answer: "36",
    solution: r`$87.5\%$ decay means $12.5\% = 1/8$ of the sample remains.
$$N/N_0 = (1/2)^{t/T_{1/2}} = 1/8 = (1/2)^{3}.$$
Hence $t = 3\times 12 = 36$ hours. Answer: **36**.`,
  },
  {
    id: "P25",
    subject: "Physics",
    section: "B",
    difficulty: "difficult",
    chapter: "Optics",
    concept: "Angle of minimum deviation of a prism",
    confidence: "High",
    reasoning:
      "The third optics slot is intentionally a prism, so the predicted paper carries ray optics and wave optics together. Minimum deviation with $\mu=\sqrt{2}$ and $A=60^{\circ}$ is a known NTA number pattern, used here with the integer answer the new Section B requires.",
    stem: r`A thin prism has refracting angle $60^{\circ}$ and refractive index $\sqrt{2}$. The angle of minimum deviation, in degrees, is`,
    answer: "30",
    solution: r`$$\mu = \frac{\sin\left(\dfrac{A+\delta_m}{2}\right)}{\sin(A/2)}.$$
$$\sqrt{2} = \frac{\sin\left(\dfrac{60^{\circ}+\delta_m}{2}\right)}{\sin 30^{\circ}} = \frac{\sin\left(\dfrac{60^{\circ}+\delta_m}{2}\right)}{1/2}.$$
$$\sin\left(\dfrac{60^{\circ}+\delta_m}{2}\right) = \frac{1}{\sqrt{2}}.$$
$$\frac{60^{\circ}+\delta_m}{2} = 45^{\circ} \Rightarrow \delta_m = 30^{\circ}.$$
Answer: **30**.`,
  },
];
