import type { Question } from "./types";

const r = String.raw;

export const chemistry: Question[] = [
  {
    id: "C1",
    subject: "Chemistry",
    section: "A",
    difficulty: "easy",
    chapter: "Some basic concepts in chemistry",
    concept: "Number of atoms from a given mass",
    confidence: "High",
    reasoning:
      "Mole concept stayed near one question a shift in 2026 (about 1.4 in January, 1.0 in April). It is the easy physical opener NTA still uses.",
    stem: r`The number of atoms in $4.6\,\mathrm{g}$ of sodium is (atomic mass of $\mathrm{Na} = 23\,\mathrm{u}$)`,
    choices: [
      { id: "A", text: r`$0.1\,N_A$` },
      { id: "B", text: r`$0.2\,N_A$` },
      { id: "C", text: r`$0.4\,N_A$` },
      { id: "D", text: r`$0.5\,N_A$` },
    ],
    answer: "B",
    solution: r`Amount of $\mathrm{Na} = 4.6/23 = 0.20\,\mathrm{mol}$.
Sodium is monatomic, so the number of atoms is $0.20\,N_A$. Answer: **B**.`,
  },
  {
    id: "C2",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Atomic structure",
    concept: "Wavelength of a Balmer line of hydrogen",
    confidence: "High",
    reasoning:
      "Atomic structure was flat across 2026 (about 1.4 then 1.3 questions a shift) and is about 5% of recent Chemistry. A named series line, not a new quantum-number invention, is the house style.",
    stem: r`The wavelength of the photon emitted when the electron in a hydrogen atom jumps from $n = 4$ to $n = 2$ is ($R = 1.097\times 10^{7}\,\mathrm{m^{-1}}$)`,
    choices: [
      { id: "A", text: r`$410\,\mathrm{nm}$` },
      { id: "B", text: r`$434\,\mathrm{nm}$` },
      { id: "C", text: r`$486\,\mathrm{nm}$` },
      { id: "D", text: r`$656\,\mathrm{nm}$` },
    ],
    answer: "C",
    solution: r`$$\frac{1}{\lambda} = R\left(\frac{1}{2^{2}}-\frac{1}{4^{2}}\right) = R\left(\frac{1}{4}-\frac{1}{16}\right) = \frac{3R}{16}.$$
$$\lambda = \frac{16}{3\times 1.097\times 10^{7}} = 4.86\times 10^{-7}\,\mathrm{m} = 486\,\mathrm{nm}.$$
This is the second line of the Balmer series. The first line ($n=3\to 2$) is $656\,\mathrm{nm}$. Answer: **C**.`,
  },
  {
    id: "C3",
    subject: "Chemistry",
    section: "A",
    difficulty: "easy",
    chapter: "Chemical bonding and molecular structure",
    concept: "Bond order from the molecular orbital configuration of dioxygen ions",
    confidence: "High",
    reasoning:
      "Bonding was 5.7% of 2024–26 Chemistry and has been asked in every recent year. $\mathrm{O_2^+}$ versus $\mathrm{O_2^-}$ is the shortest MO question that still separates students who only memorise $\mathrm{O_2}$.",
    stem: r`The species with bond order $2.5$ is`,
    choices: [
      { id: "A", text: r`$\mathrm{O_2}$` },
      { id: "B", text: r`$\mathrm{O_2^+}$` },
      { id: "C", text: r`$\mathrm{O_2^-}$` },
      { id: "D", text: r`$\mathrm{O_2^{2-}}$` },
    ],
    answer: "B",
    solution: r`The relevant MO order is $\sigma 2p_z,\ \pi 2p_x=\pi 2p_y,\ \pi^{*}2p_x=\pi^{*}2p_y,\ \sigma^{*}2p_z$.
$\mathrm{O_2}$ has 8 bonding and 4 antibonding electrons from the valence set counted in the usual bond-order scheme: bond order $2$.
Removing one antibonding electron gives $\mathrm{O_2^+}$ and bond order $(8-3)/2 = 2.5$.
$\mathrm{O_2^-}$ is $1.5$ and $\mathrm{O_2^{2-}}$ is $1$. Answer: **B**.`,
  },
  {
    id: "C4",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Chemical thermodynamics",
    concept: "Temperature range of spontaneity when $\Delta H$ and $\Delta S$ are both negative",
    confidence: "Medium",
    reasoning:
      "Thermodynamics was steady at about one question a shift (24 questions in 2026). The sign analysis, including the joule–kilojoule trap, is more characteristic of recent papers than a long Born–Haber cycle.",
    stem: r`For a reaction, $\Delta H = -40\,\mathrm{kJ\,mol^{-1}}$ and $\Delta S = -50\,\mathrm{J\,K^{-1}\,mol^{-1}}$. The reaction is spontaneous`,
    choices: [
      { id: "A", text: "at every temperature" },
      { id: "B", text: "below $800\,\mathrm{K}$" },
      { id: "C", text: "above $800\,\mathrm{K}$" },
      { id: "D", text: "only at $800\,\mathrm{K}$" },
    ],
    answer: "B",
    solution: r`$\Delta G = \Delta H-T\Delta S$, and both $\Delta H$ and $\Delta S$ are negative, so the reaction can be spontaneous only at low temperature.
Using joules,
$$\Delta G = -40000 - T(-50) = -40000+50T.$$
$\Delta G<0$ when $50T<40000$, that is $T<800\,\mathrm{K}$.
At $800\,\mathrm{K}$, $\Delta G=0$; the reaction is not spontaneous in the strict sense. Answer: **B**.`,
  },
  {
    id: "C5",
    subject: "Chemistry",
    section: "A",
    difficulty: "difficult",
    chapter: "Equilibrium",
    concept: "Degree of dissociation from $K_p$ for $\\mathrm{A}\\rightleftharpoons 2\\mathrm{B}$",
    confidence: "High",
    reasoning:
      "Equilibrium rose from about 1.1 to about 1.7 questions a shift between January and April 2026. A gaseous $K_p$ with $\Delta n\neq 0$ is the calculation that returned with that rise.",
    stem: r`For the equilibrium $\mathrm{A(g)}\rightleftharpoons 2\mathrm{B(g)}$, $K_p = 4\,\mathrm{atm}$ at a certain temperature. The reaction is started with pure $\mathrm{A}$, and the total pressure at equilibrium is $3\,\mathrm{atm}$. The degree of dissociation of $\mathrm{A}$ is`,
    choices: [
      { id: "A", text: r`$0.25$` },
      { id: "B", text: r`$0.40$` },
      { id: "C", text: r`$0.50$` },
      { id: "D", text: r`$0.75$` },
    ],
    answer: "C",
    solution: r`If the initial amount of $\mathrm{A}$ is $1\,\mathrm{mol}$ and the degree of dissociation is $\alpha$, the amounts at equilibrium are $1-\alpha$ of $\mathrm{A}$ and $2\alpha$ of $\mathrm{B}$. The total amount is $1+\alpha$.
$$K_p = \frac{(2\alpha)^2}{(1-\alpha)(1+\alpha)}\,P = \frac{4\alpha^{2}}{1-\alpha^{2}}\,P.$$
$$4 = \frac{4\alpha^{2}}{1-\alpha^{2}}\times 3 \Rightarrow 1-\alpha^{2} = 3\alpha^{2} \Rightarrow \alpha^{2} = \tfrac14 \Rightarrow \alpha = 0.50.$$
Answer: **C**.`,
  },
  {
    id: "C6",
    subject: "Chemistry",
    section: "A",
    difficulty: "difficult",
    chapter: "Equilibrium",
    concept: "pH of an acid more dilute than $10^{-7}\\,\\mathrm{M}$, including water",
    confidence: "Medium",
    reasoning:
      "A second equilibrium item matches the April 2026 increase. The $10^{-8}\,\mathrm{M}$ strong-acid pH is the concept that separates students who write $\mathrm{pH}=8$ from those who include the autoionisation of water. It was under-used in the easier April chemistry papers and is a plausible return.",
    stem: r`The pH of an aqueous solution of $1.0\times 10^{-8}\,\mathrm{M}\ \mathrm{HCl}$ at $25^{\circ}\mathrm{C}$ is closest to`,
    choices: [
      { id: "A", text: r`$8.00$` },
      { id: "B", text: r`$7.00$` },
      { id: "C", text: r`$6.98$` },
      { id: "D", text: r`$6.00$` },
    ],
    answer: "C",
    solution: r`Water also supplies $\mathrm{H^{+}}$. Charge balance gives
$$[\mathrm{H^{+}}] = 1.0\times 10^{-8}+\frac{1.0\times 10^{-14}}{[\mathrm{H^{+}}]}.$$
With $x = [\mathrm{H^{+}}]$,
$$x^{2}-1.0\times 10^{-8}x-1.0\times 10^{-14} = 0.$$
$$x = \frac{1.0\times 10^{-8}+\sqrt{4.01\times 10^{-14}}}{2} = 1.05\times 10^{-7}\,\mathrm{M}.$$
$$\mathrm{pH} = -\log(1.05\times 10^{-7}) \approx 6.98.$$
The solution is still slightly acidic. Answer: **C**.`,
  },
  {
    id: "C7",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Redox reactions and electrochemistry",
    concept: "Extracting a standard electrode potential from $E^{\circ}_{\mathrm{cell}}$",
    confidence: "High",
    reasoning:
      "Electrochemistry is the third-heaviest recent chemistry unit (Edurack 2024–26: 6.8% together with redox). One standard-potential subtraction is more likely than a full Nernst integer, which is placed in Section B elsewhere only if needed. Here the Nernst-style item is the conductivity numerical.",
    stem: r`The standard emf of the cell $\mathrm{Zn(s)}\,|\,\mathrm{Zn^{2+}(aq)}\,||\,\mathrm{Cu^{2+}(aq)}\,|\,\mathrm{Cu(s)}$ is $1.10\,\mathrm{V}$. If $E^{\circ}(\mathrm{Cu^{2+}/Cu}) = +0.34\,\mathrm{V}$, then $E^{\circ}(\mathrm{Zn^{2+}/Zn})$ is`,
    choices: [
      { id: "A", text: r`$+0.76\,\mathrm{V}$` },
      { id: "B", text: r`$-0.76\,\mathrm{V}$` },
      { id: "C", text: r`$+1.44\,\mathrm{V}$` },
      { id: "D", text: r`$-0.34\,\mathrm{V}$` },
    ],
    answer: "B",
    solution: r`$$E^{\circ}_{\mathrm{cell}} = E^{\circ}_{\mathrm{cathode}}-E^{\circ}_{\mathrm{anode}} = E^{\circ}(\mathrm{Cu^{2+}/Cu})-E^{\circ}(\mathrm{Zn^{2+}/Zn}).$$
$$1.10 = 0.34-E^{\circ}(\mathrm{Zn^{2+}/Zn}).$$
$$E^{\circ}(\mathrm{Zn^{2+}/Zn}) = 0.34-1.10 = -0.76\,\mathrm{V}.$$
Answer: **B**.`,
  },
  {
    id: "C8",
    subject: "Chemistry",
    section: "A",
    difficulty: "easy",
    chapter: "Chemical kinetics",
    concept: "Time for 75% completion of a first-order reaction",
    confidence: "High",
    reasoning:
      "Kinetics is a permanent numerical chapter (about one question a shift over 2022–26). The two-half-life reading of 75% completion is the easy version; the harder integrated-law integer is in Section B.",
    stem: r`The half-life of a first-order reaction is $20$ minutes. The time needed for $75\%$ completion of the same reaction is`,
    choices: [
      { id: "A", text: r`$20\,\mathrm{min}$` },
      { id: "B", text: r`$30\,\mathrm{min}$` },
      { id: "C", text: r`$40\,\mathrm{min}$` },
      { id: "D", text: r`$60\,\mathrm{min}$` },
    ],
    answer: "C",
    solution: r`$75\%$ completion leaves $25\% = 1/4$ of the reactant, which is two half-lives.
$$t = 2\times 20 = 40\,\mathrm{min}.$$
For a first-order reaction the half-life does not depend on concentration. Answer: **C**.`,
  },
  {
    id: "C9",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Solutions",
    concept: "Relative lowering of vapour pressure",
    confidence: "High",
    reasoning:
      "Solutions held about 5.5% of 2024–26 Chemistry (24 questions in 2026). Raoult’s law for a non-volatile solute is the most repeated subtopic; colligative-factor items are the usual variation and appear here as the Section B freezing-point integer.",
    stem: r`One mole of a non-volatile solute is dissolved in $50\,\mathrm{mol}$ of water. The relative lowering of the vapour pressure of water is`,
    choices: [
      { id: "A", text: r`$1/50$` },
      { id: "B", text: r`$1/51$` },
      { id: "C", text: r`$50/51$` },
      { id: "D", text: r`$1/49$` },
    ],
    answer: "B",
    solution: r`For a non-volatile solute,
$$\frac{P^{\circ}-P}{P^{\circ}} = x_{\text{solute}} = \frac{1}{1+50} = \frac{1}{51}.$$
Option C is the mole fraction of the solvent. Answer: **B**.`,
  },
  {
    id: "C10",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Some basic principles of organic chemistry",
    concept: "Inductive effect and acid strength of chloroacetic acids",
    confidence: "High",
    reasoning:
      "GOC jumped in January 2026 (the unit ‘some basic principles’ was the sharp organic riser that year). Acidity order by $-I$ effect is the NCERT-faithful form of that rise, not a named-reaction memory test.",
    stem: r`The correct order of acid strength is`,
    choices: [
      { id: "A", text: r`$\mathrm{CH_3COOH}>\mathrm{ClCH_2COOH}>\mathrm{Cl_2CHCOOH}$` },
      { id: "B", text: r`$\mathrm{Cl_2CHCOOH}>\mathrm{ClCH_2COOH}>\mathrm{CH_3COOH}$` },
      { id: "C", text: r`$\mathrm{ClCH_2COOH}>\mathrm{Cl_2CHCOOH}>\mathrm{CH_3COOH}$` },
      { id: "D", text: r`$\mathrm{CH_3COOH}>\mathrm{Cl_2CHCOOH}>\mathrm{ClCH_2COOH}$` },
    ],
    answer: "B",
    solution: r`Chlorine withdraws electrons by the $-I$ effect and stabilises the carboxylate ion. Two chlorines withdraw more strongly than one.
$$\mathrm{Cl_2CHCOOH}>\mathrm{ClCH_2COOH}>\mathrm{CH_3COOH}.$$
Answer: **B**.`,
  },
  {
    id: "C11",
    subject: "Chemistry",
    section: "A",
    difficulty: "difficult",
    chapter: "Some basic principles of organic chemistry",
    concept: "Geometrical isomers of a symmetric conjugated diene",
    confidence: "Medium",
    reasoning:
      "A second GOC item is justified by the 2025–26 spike, but it should not be another acidity order. Counting geometrical isomers of a symmetric diene is the modification: the ends are identical, so $EZ$ and $ZE$ are the same compound.",
    stem: r`The number of geometrical isomers of $\mathrm{CH_3CH{=}CHCH{=}CHCH_3}$ is`,
    choices: [
      { id: "A", text: "2" },
      { id: "B", text: "3" },
      { id: "C", text: "4" },
      { id: "D", text: "6" },
    ],
    answer: "B",
    solution: r`Each double bond can be $E$ or $Z$, which suggests four combinations: $(2E,4E)$, $(2Z,4Z)$, $(2E,4Z)$ and $(2Z,4E)$.
The two ends of the chain are identical methyl groups, so $(2E,4Z)$ and $(2Z,4E)$ are the same molecule turned end to end.
There is no chiral centre. The distinct geometrical isomers are three. Answer: **B**.`,
  },
  {
    id: "C12",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Hydrocarbons",
    concept: "Peroxide-effect addition of HBr to propene",
    confidence: "High",
    reasoning:
      "Hydrocarbons rose from about 1.3 to about 1.9 questions a shift in 2026 and remain a top-five chemistry unit. Anti-Markovnikov HBr is the reaction NTA returns to; a second hydrocarbon item is the ozonolysis question.",
    stem: r`The major product of the reaction of propene with $\mathrm{HBr}$ in the presence of benzoyl peroxide is`,
    choices: [
      { id: "A", text: "2-bromopropane" },
      { id: "B", text: "1-bromopropane" },
      { id: "C", text: "1,2-dibromopropane" },
      { id: "D", text: "propane" },
    ],
    answer: "B",
    solution: r`Peroxide initiates a free-radical addition of $\mathrm{HBr}$. The bromine atom adds so as to give the more stable secondary radical, and the product is the anti-Markovnikov bromide, 1-bromopropane.
Without peroxide the major product would be 2-bromopropane. $\mathrm{HCl}$ and $\mathrm{HI}$ do not show this peroxide effect. Answer: **B**.`,
  },
  {
    id: "C13",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Hydrocarbons",
    concept: "Reductive ozonolysis of an unsymmetrical alkene",
    confidence: "High",
    reasoning:
      "Ozonolysis is the second hydrocarbon pattern that has survived every syllabus cut since 2019. It tests structure, not a long mechanism.",
    stem: r`Reductive ozonolysis of 2-methylbut-2-ene gives`,
    choices: [
      { id: "A", text: "propanone and ethanal" },
      { id: "B", text: "ethanal only" },
      { id: "C", text: "propanal and methanal" },
      { id: "D", text: "butan-2-one only" },
    ],
    answer: "A",
    solution: r`The alkene is $(\mathrm{CH_3})_2\mathrm{C{=}CHCH_3}$.
Cleavage of the double bond, with reductive work-up, gives $(\mathrm{CH_3})_2\mathrm{C{=}O}$ and $\mathrm{CH_3CHO}$: propanone and ethanal. Answer: **A**.`,
  },
  {
    id: "C14",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Organic compounds containing halogens",
    concept: "Substrate that reacts fastest by the $\\mathrm{S_N1}$ path",
    confidence: "Medium",
    reasoning:
      "Haloalkanes are a smaller unit than oxygen compounds, but one mechanism comparison appears in most shifts. $\mathrm{S_N1}$ rate by cation stability is more likely than a named preparation of phenol.",
    stem: r`Which compound reacts fastest with aqueous $\mathrm{KOH}$?`,
    choices: [
      { id: "A", text: r`$\mathrm{CH_3CH_2Cl}$` },
      { id: "B", text: r`$(\mathrm{CH_3})_3\mathrm{CCl}$` },
      { id: "C", text: r`$\mathrm{CH_3Cl}$` },
      { id: "D", text: r`$\mathrm{CH_2{=}CHCl}$` },
    ],
    answer: "B",
    solution: r`Aqueous $\mathrm{KOH}$ with an alkyl halide that can form a stable cation proceeds mainly by $\mathrm{S_N1}$.
$(\mathrm{CH_3})_3\mathrm{CCl}$ gives a tertiary carbocation. Methyl and primary chlorides are slow by this route, and vinyl chloride does not form $\mathrm{CH_2{=}CH^{+}}$ readily because the $\mathrm{C-Cl}$ bond has partial double-bond character. Answer: **B**.`,
  },
  {
    id: "C15",
    subject: "Chemistry",
    section: "A",
    difficulty: "easy",
    chapter: "Organic compounds containing oxygen",
    concept: "Iodoform test and the $\\mathrm{CH_3CH(OH)-}$ unit",
    confidence: "High",
    reasoning:
      "Oxygen compounds were still the second-largest chemistry block of 2024–26 (7.5%), even after falling from about 2.2 to 1.6 questions a shift inside 2026. One recognition test is the easy part of that quota.",
    stem: r`Which compound gives a positive iodoform test?`,
    choices: [
      { id: "A", text: r`$\mathrm{CH_3CH_2CH_2OH}$` },
      { id: "B", text: r`$\mathrm{CH_3CH(OH)CH_3}$` },
      { id: "C", text: r`$(\mathrm{CH_3})_3\mathrm{COH}$` },
      { id: "D", text: r`$\mathrm{C_6H_5CH_2OH}$` },
    ],
    answer: "B",
    solution: r`The iodoform test is given by methyl ketones and by alcohols that can be oxidised to them, in particular the $\mathrm{CH_3CH(OH)-}$ group.
Propan-2-ol has that group. Propan-1-ol, 2-methylpropan-2-ol and benzyl alcohol do not. Answer: **B**.`,
  },
  {
    id: "C16",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Organic compounds containing oxygen",
    concept: "Requirement of an enolisable hydrogen for aldol condensation",
    confidence: "High",
    reasoning:
      "The second oxygen-compound question should be a carbonyl reaction, which is where this chapter’s marks actually sit. ‘No $\alpha$-hydrogen’ is the concept; a full aldol mechanism with heating is the harder variant and is not needed twice.",
    stem: r`Which compound does **not** undergo aldol condensation with dilute aqueous alkali?`,
    choices: [
      { id: "A", text: "ethanal" },
      { id: "B", text: "propanal" },
      { id: "C", text: "benzaldehyde" },
      { id: "D", text: "propanone" },
    ],
    answer: "C",
    solution: r`Aldol condensation needs an acidic hydrogen on the carbon next to the carbonyl, so that an enolate can form.
Benzaldehyde has no $\alpha$-hydrogen. Ethanal, propanal and propanone all have at least one. (Benzaldehyde undergoes Cannizzaro reaction in concentrated alkali.) Answer: **C**.`,
  },
  {
    id: "C17",
    subject: "Chemistry",
    section: "A",
    difficulty: "difficult",
    chapter: "Organic compounds containing nitrogen",
    concept: "Aqueous basicity order of methylamines",
    confidence: "High",
    reasoning:
      "Nitrogen compounds were stable at about 1.4 questions a shift in both 2026 sessions. The aqueous order of methylamines is the NCERT exception (solvation plus inductive effect) and is a better prediction than another preparation of aniline.",
    stem: r`In aqueous solution, the correct order of basic strength is`,
    choices: [
      { id: "A", text: r`$(\mathrm{CH_3})_2\mathrm{NH}>\mathrm{CH_3NH_2}>(\mathrm{CH_3})_3\mathrm{N}>\mathrm{NH_3}$` },
      { id: "B", text: r`$(\mathrm{CH_3})_3\mathrm{N}>(\mathrm{CH_3})_2\mathrm{NH}>\mathrm{CH_3NH_2}>\mathrm{NH_3}$` },
      { id: "C", text: r`$\mathrm{NH_3}>\mathrm{CH_3NH_2}>(\mathrm{CH_3})_2\mathrm{NH}>(\mathrm{CH_3})_3\mathrm{N}$` },
      { id: "D", text: r`$\mathrm{CH_3NH_2}>(\mathrm{CH_3})_2\mathrm{NH}>(\mathrm{CH_3})_3\mathrm{N}>\mathrm{NH_3}$` },
    ],
    answer: "A",
    solution: r`In water two effects compete. Methyl groups increase the availability of the lone pair, but solvation of the ammonium ion is better when more hydrogens are attached to nitrogen.
The observed order for the methyl series is
$$(\mathrm{CH_3})_2\mathrm{NH}>\mathrm{CH_3NH_2}>(\mathrm{CH_3})_3\mathrm{N}>\mathrm{NH_3}.$$
Option B is the gas-phase inductive order, not the aqueous order. Answer: **A**.`,
  },
  {
    id: "C18",
    subject: "Chemistry",
    section: "A",
    difficulty: "easy",
    chapter: "Biomolecules",
    concept: "Why sucrose is a non-reducing sugar",
    confidence: "High",
    reasoning:
      "Biomolecules rose from about 0.9 to about 1.4 questions a shift in April 2026. Polymers and environmental chemistry remain deleted; biomolecules does not. The glycosidic lock in sucrose is the NCERT sentence most likely to be asked directly.",
    stem: r`Sucrose is a non-reducing sugar because`,
    choices: [
      { id: "A", text: "it is a disaccharide of glucose and fructose." },
      { id: "B", text: "the anomeric carbons of both monosaccharide units are tied up in the glycosidic bond." },
      { id: "C", text: "it contains a fructose unit." },
      { id: "D", text: "it is optically inactive." },
    ],
    answer: "B",
    solution: r`Sucrose is $\alpha$-D-glucopyranosyl-$(1\to 2)$-$\beta$-D-fructofuranoside. Both anomeric carbons are in the glycosidic bond, so neither ring can open to a free aldehyde or ketone.
Maltose is also a disaccharide but is reducing, so A is not the reason. Sucrose is optically active, so D is false. Answer: **B**.`,
  },
  {
    id: "C19",
    subject: "Chemistry",
    section: "A",
    difficulty: "moderate",
    chapter: "Classification of elements and periodicity",
    concept: "Ionic radius in an isoelectronic series",
    confidence: "Medium",
    reasoning:
      "Periodicity is a smaller unit, usually one question. After the deletion of the s-block chapter, isoelectronic radius is one of the periodicity ideas that still has historical weight and was not over-asked in 2026.",
    stem: r`Which ion has the largest radius?`,
    choices: [
      { id: "A", text: r`$\mathrm{Mg^{2+}}$` },
      { id: "B", text: r`$\mathrm{Na^{+}}$` },
      { id: "C", text: r`$\mathrm{F^{-}}$` },
      { id: "D", text: r`$\mathrm{O^{2-}}$` },
    ],
    answer: "D",
    solution: r`$\mathrm{O^{2-}}$, $\mathrm{F^{-}}$, $\mathrm{Na^{+}}$ and $\mathrm{Mg^{2+}}$ are isoelectronic ($10$ electrons).
For the same number of electrons, the ion with the smallest nuclear charge is the largest.
$$r(\mathrm{O^{2-}})>r(\mathrm{F^{-}})>r(\mathrm{Na^{+}})>r(\mathrm{Mg^{2+}}).$$
Answer: **D**.`,
  },
  {
    id: "C20",
    subject: "Chemistry",
    section: "A",
    difficulty: "difficult",
    chapter: "p-Block elements",
    concept: "Basicity and $\\mathrm{P-H}$ bonds in oxoacids of phosphorus",
    confidence: "Medium",
    reasoning:
      "p-Block fell to 18 questions in 2026, below coordination compounds and below its own 2024 count, so it is a comeback candidate rather than a guarantee. January 2026 also used multi-statement inorganic items. Both signals point to one statement-count on phosphorus oxoacids, which are still explicitly in the NCERT p-block that remains.",
    stem: r`How many of the following statements are correct?
(i) $\mathrm{H_3PO_2}$ is a monobasic acid.
(ii) $\mathrm{H_3PO_3}$ is a dibasic acid.
(iii) $\mathrm{H_3PO_4}$ is a tribasic acid.
(iv) $\mathrm{H_3PO_2}$ contains two $\mathrm{P-H}$ bonds.`,
    choices: [
      { id: "A", text: "1" },
      { id: "B", text: "2" },
      { id: "C", text: "3" },
      { id: "D", text: "4" },
    ],
    answer: "D",
    solution: r`Basicity equals the number of $\mathrm{OH}$ groups, not the number of hydrogen atoms.
$\mathrm{H_3PO_2}$ has one $\mathrm{P-OH}$ and two $\mathrm{P-H}$ bonds, so it is monobasic. Statement (i) and (iv) are correct.
$\mathrm{H_3PO_3}$ has two $\mathrm{P-OH}$ bonds, so it is dibasic. Statement (ii) is correct.
$\mathrm{H_3PO_4}$ has three $\mathrm{P-OH}$ bonds, so it is tribasic. Statement (iii) is correct.
All four statements are correct. Answer: **D**.`,
  },
  {
    id: "C21",
    subject: "Chemistry",
    section: "B",
    difficulty: "moderate",
    chapter: "Redox reactions and electrochemistry",
    concept: "Molar conductivity from specific conductance",
    confidence: "High",
    reasoning:
      "Electrochemistry’s numerical half is usually $\Lambda_m = 1000\kappa/C$ or a Nernst evaluation. The conductivity form gives a clean integer and matches the chapter’s weight.",
    stem: r`The specific conductance of a $0.010\,\mathrm{M}$ aqueous solution of $\mathrm{KCl}$ is $1.4\times 10^{-3}\,\mathrm{S\,cm^{-1}}$. Its molar conductivity, in $\mathrm{S\,cm^{2}\,mol^{-1}}$, is`,
    answer: "140",
    solution: r`$$\Lambda_m = \frac{1000\,\kappa}{C} = \frac{1000\times 1.4\times 10^{-3}}{0.010} = 140\,\mathrm{S\,cm^{2}\,mol^{-1}}.$$
Answer: **140**.`,
  },
  {
    id: "C22",
    subject: "Chemistry",
    section: "B",
    difficulty: "moderate",
    chapter: "Chemical kinetics",
    concept: "Time for 90% completion when $k$ is given as $2.303\\times 10^{-3}$",
    confidence: "High",
    reasoning:
      "A first-order time calculation is among the most repeated Section B templates since numericals became compulsory and negatively marked. The constant is chosen so the answer is exact rather than a rounding exercise.",
    stem: r`The rate constant of a first-order reaction is $2.303\times 10^{-3}\,\mathrm{s^{-1}}$. The time, in seconds, required for $90\%$ completion of the reaction is`,
    answer: "1000",
    solution: r`$$k = \frac{2.303}{t}\log\frac{a}{a-x}.$$
For $90\%$ completion, $a/(a-x) = 10$ and $\log 10 = 1$.
$$t = \frac{2.303}{2.303\times 10^{-3}} = 1000\,\mathrm{s}.$$
Answer: **1000**.`,
  },
  {
    id: "C23",
    subject: "Chemistry",
    section: "B",
    difficulty: "moderate",
    chapter: "Equilibrium",
    concept: "Evaluation of $K_c$ from equilibrium concentrations",
    confidence: "High",
    reasoning:
      "With equilibrium up in April 2026, a direct $K_c$ substitution is the fair Section B partner of the $K_p$ multiple-choice item. It is intentionally shorter than C5.",
    stem: r`At equilibrium for $2\mathrm{SO_2(g)}+\mathrm{O_2(g)}\rightleftharpoons 2\mathrm{SO_3(g)}$, the concentrations are $[\mathrm{SO_2}] = 0.20\,\mathrm{M}$, $[\mathrm{O_2}] = 0.10\,\mathrm{M}$ and $[\mathrm{SO_3}] = 0.40\,\mathrm{M}$. The value of $K_c$ is`,
    answer: "40",
    solution: r`$$K_c = \frac{[\mathrm{SO_3}]^{2}}{[\mathrm{SO_2}]^{2}[\mathrm{O_2}]} = \frac{(0.40)^{2}}{(0.20)^{2}(0.10)} = \frac{0.16}{0.004} = 40.$$
Answer: **40**.`,
  },
  {
    id: "C24",
    subject: "Chemistry",
    section: "B",
    difficulty: "moderate",
    chapter: "Coordination compounds",
    concept: "Unpaired electrons in a high-spin octahedral complex of $\\mathrm{Co^{3+}}$",
    confidence: "High",
    reasoning:
      "Coordination compounds were the single largest chemistry chapter of 2024–26 (7.8%, and 40 questions in 2026). Unpaired electrons in $[\mathrm{CoF_6}]^{3-}$ is the high-spin counterpart of the over-used $[\mathrm{Fe(CN)_6}]^{3-}$ item.",
    stem: r`The number of unpaired electrons in $[\mathrm{CoF_6}]^{3-}$ is`,
    answer: "4",
    solution: r`Cobalt in the $+3$ state is $d^{6}$. Fluoride is a weak-field ligand, so the complex is high-spin octahedral.
The configuration is $t_{2g}^{4}\,e_g^{2}$: four unpaired electrons.
(The strong-field analogue $[\mathrm{Co(CN)_6}]^{3-}$ would be $t_{2g}^{6}$ and diamagnetic.) Answer: **4**.`,
  },
  {
    id: "C25",
    subject: "Chemistry",
    section: "B",
    difficulty: "difficult",
    chapter: "Solutions",
    concept: "Molality from a measured freezing-point depression",
    confidence: "Medium",
    reasoning:
      "A second solutions item, and the harder of the two, follows the chapter’s steady 5% share. The question asks for $100$ times the molality so that the NTA integer key is exact, which is how several 2025–26 colligative numericals were framed.",
    stem: r`An aqueous solution of a non-volatile, non-electrolyte solute freezes at $-0.186^{\circ}\mathrm{C}$. $K_f$ for water is $1.86\,\mathrm{K\,kg\,mol^{-1}}$. The molality of the solution, multiplied by $100$, is`,
    answer: "10",
    solution: r`For a non-electrolyte, $i=1$ and
$$\Delta T_f = K_f\,m.$$
$$m = \frac{0.186}{1.86} = 0.10\,\mathrm{mol\,kg^{-1}}.$$
$$100m = 10.$$
Answer: **10**.`,
  },
];
