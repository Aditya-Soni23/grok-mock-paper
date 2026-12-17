import { Gt as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as katex } from "../_libs/katex.mjs";
// node_modules/.nitro/vite/services/ssr/assets/questions-Bw_fJiXF.js
var import_jsx_runtime = require_jsx_runtime();
function renderMath(src, display) {
	try {
		return katex.renderToString(src, {
			displayMode: display,
			throwOnError: false,
			strict: "ignore"
		});
	} catch {
		return src;
	}
}
/** Trusted paper copy only. Supports $...$ and $$...$$. */
function Rich({ text, className = "" }) {
	const parts = [];
	const pattern = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
	let last = 0;
	let match;
	while (match = pattern.exec(text)) {
		if (match.index > last) parts.push({
			html: escapeHtml(text.slice(last, match.index)),
			kind: "text"
		});
		const display = match[1] != null;
		const src = display ? match[1] : match[2];
		parts.push({
			html: renderMath(src, display),
			kind: "math"
		});
		last = match.index + match[0].length;
	}
	if (last < text.length) parts.push({
		html: escapeHtml(text.slice(last)),
		kind: "text"
	});
	const html = parts.map((p) => p.kind === "text" ? p.html.replace(/\n/g, "<br/>") : p.html).join("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		dangerouslySetInnerHTML: { __html: html }
	});
}
function escapeHtml(s) {
	return s.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
}
var r$2 = String.raw;
var chemistry = [
	{
		id: "C1",
		subject: "Chemistry",
		section: "A",
		difficulty: "easy",
		chapter: "Some basic concepts in chemistry",
		concept: "Number of atoms from a given mass",
		confidence: "High",
		reasoning: "Mole concept stayed near one question a shift in 2026 (about 1.4 in January, 1.0 in April). It is the easy physical opener NTA still uses.",
		stem: r$2`The number of atoms in $4.6\,\mathrm{g}$ of sodium is (atomic mass of $\mathrm{Na} = 23\,\mathrm{u}$)`,
		choices: [
			{
				id: "A",
				text: r$2`$0.1\,N_A$`
			},
			{
				id: "B",
				text: r$2`$0.2\,N_A$`
			},
			{
				id: "C",
				text: r$2`$0.4\,N_A$`
			},
			{
				id: "D",
				text: r$2`$0.5\,N_A$`
			}
		],
		answer: "B",
		solution: r$2`Amount of $\mathrm{Na} = 4.6/23 = 0.20\,\mathrm{mol}$.
Sodium is monatomic, so the number of atoms is $0.20\,N_A$. Answer: **B**.`
	},
	{
		id: "C2",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Atomic structure",
		concept: "Wavelength of a Balmer line of hydrogen",
		confidence: "High",
		reasoning: "Atomic structure was flat across 2026 (about 1.4 then 1.3 questions a shift) and is about 5% of recent Chemistry. A named series line, not a new quantum-number invention, is the house style.",
		stem: r$2`The wavelength of the photon emitted when the electron in a hydrogen atom jumps from $n = 4$ to $n = 2$ is ($R = 1.097\times 10^{7}\,\mathrm{m^{-1}}$)`,
		choices: [
			{
				id: "A",
				text: r$2`$410\,\mathrm{nm}$`
			},
			{
				id: "B",
				text: r$2`$434\,\mathrm{nm}$`
			},
			{
				id: "C",
				text: r$2`$486\,\mathrm{nm}$`
			},
			{
				id: "D",
				text: r$2`$656\,\mathrm{nm}$`
			}
		],
		answer: "C",
		solution: r$2`$$\frac{1}{\lambda} = R\left(\frac{1}{2^{2}}-\frac{1}{4^{2}}\right) = R\left(\frac{1}{4}-\frac{1}{16}\right) = \frac{3R}{16}.$$
$$\lambda = \frac{16}{3\times 1.097\times 10^{7}} = 4.86\times 10^{-7}\,\mathrm{m} = 486\,\mathrm{nm}.$$
This is the second line of the Balmer series. The first line ($n=3\to 2$) is $656\,\mathrm{nm}$. Answer: **C**.`
	},
	{
		id: "C3",
		subject: "Chemistry",
		section: "A",
		difficulty: "easy",
		chapter: "Chemical bonding and molecular structure",
		concept: "Bond order from the molecular orbital configuration of dioxygen ions",
		confidence: "High",
		reasoning: "Bonding was 5.7% of 2024–26 Chemistry and has been asked in every recent year. $mathrm{O_2^+}$ versus $mathrm{O_2^-}$ is the shortest MO question that still separates students who only memorise $mathrm{O_2}$.",
		stem: r$2`The species with bond order $2.5$ is`,
		choices: [
			{
				id: "A",
				text: r$2`$\mathrm{O_2}$`
			},
			{
				id: "B",
				text: r$2`$\mathrm{O_2^+}$`
			},
			{
				id: "C",
				text: r$2`$\mathrm{O_2^-}$`
			},
			{
				id: "D",
				text: r$2`$\mathrm{O_2^{2-}}$`
			}
		],
		answer: "B",
		solution: r$2`The relevant MO order is $\sigma 2p_z,\ \pi 2p_x=\pi 2p_y,\ \pi^{*}2p_x=\pi^{*}2p_y,\ \sigma^{*}2p_z$.
$\mathrm{O_2}$ has 8 bonding and 4 antibonding electrons from the valence set counted in the usual bond-order scheme: bond order $2$.
Removing one antibonding electron gives $\mathrm{O_2^+}$ and bond order $(8-3)/2 = 2.5$.
$\mathrm{O_2^-}$ is $1.5$ and $\mathrm{O_2^{2-}}$ is $1$. Answer: **B**.`
	},
	{
		id: "C4",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Chemical thermodynamics",
		concept: "Temperature range of spontaneity when $Delta H$ and $Delta S$ are both negative",
		confidence: "Medium",
		reasoning: "Thermodynamics was steady at about one question a shift (24 questions in 2026). The sign analysis, including the joule–kilojoule trap, is more characteristic of recent papers than a long Born–Haber cycle.",
		stem: r$2`For a reaction, $\Delta H = -40\,\mathrm{kJ\,mol^{-1}}$ and $\Delta S = -50\,\mathrm{J\,K^{-1}\,mol^{-1}}$. The reaction is spontaneous`,
		choices: [
			{
				id: "A",
				text: "at every temperature"
			},
			{
				id: "B",
				text: "below $800,mathrm{K}$"
			},
			{
				id: "C",
				text: "above $800,mathrm{K}$"
			},
			{
				id: "D",
				text: "only at $800,mathrm{K}$"
			}
		],
		answer: "B",
		solution: r$2`$\Delta G = \Delta H-T\Delta S$, and both $\Delta H$ and $\Delta S$ are negative, so the reaction can be spontaneous only at low temperature.
Using joules,
$$\Delta G = -40000 - T(-50) = -40000+50T.$$
$\Delta G<0$ when $50T<40000$, that is $T<800\,\mathrm{K}$.
At $800\,\mathrm{K}$, $\Delta G=0$; the reaction is not spontaneous in the strict sense. Answer: **B**.`
	},
	{
		id: "C5",
		subject: "Chemistry",
		section: "A",
		difficulty: "difficult",
		chapter: "Equilibrium",
		concept: "Degree of dissociation from $K_p$ for $\\mathrm{A}\\rightleftharpoons 2\\mathrm{B}$",
		confidence: "High",
		reasoning: "Equilibrium rose from about 1.1 to about 1.7 questions a shift between January and April 2026. A gaseous $K_p$ with $Delta n\neq 0$ is the calculation that returned with that rise.",
		stem: r$2`For the equilibrium $\mathrm{A(g)}\rightleftharpoons 2\mathrm{B(g)}$, $K_p = 4\,\mathrm{atm}$ at a certain temperature. The reaction is started with pure $\mathrm{A}$, and the total pressure at equilibrium is $3\,\mathrm{atm}$. The degree of dissociation of $\mathrm{A}$ is`,
		choices: [
			{
				id: "A",
				text: r$2`$0.25$`
			},
			{
				id: "B",
				text: r$2`$0.40$`
			},
			{
				id: "C",
				text: r$2`$0.50$`
			},
			{
				id: "D",
				text: r$2`$0.75$`
			}
		],
		answer: "C",
		solution: r$2`If the initial amount of $\mathrm{A}$ is $1\,\mathrm{mol}$ and the degree of dissociation is $\alpha$, the amounts at equilibrium are $1-\alpha$ of $\mathrm{A}$ and $2\alpha$ of $\mathrm{B}$. The total amount is $1+\alpha$.
$$K_p = \frac{(2\alpha)^2}{(1-\alpha)(1+\alpha)}\,P = \frac{4\alpha^{2}}{1-\alpha^{2}}\,P.$$
$$4 = \frac{4\alpha^{2}}{1-\alpha^{2}}\times 3 \Rightarrow 1-\alpha^{2} = 3\alpha^{2} \Rightarrow \alpha^{2} = \tfrac14 \Rightarrow \alpha = 0.50.$$
Answer: **C**.`
	},
	{
		id: "C6",
		subject: "Chemistry",
		section: "A",
		difficulty: "difficult",
		chapter: "Equilibrium",
		concept: "pH of an acid more dilute than $10^{-7}\\,\\mathrm{M}$, including water",
		confidence: "Medium",
		reasoning: "A second equilibrium item matches the April 2026 increase. The $10^{-8},mathrm{M}$ strong-acid pH is the concept that separates students who write $mathrm{pH}=8$ from those who include the autoionisation of water. It was under-used in the easier April chemistry papers and is a plausible return.",
		stem: r$2`The pH of an aqueous solution of $1.0\times 10^{-8}\,\mathrm{M}\ \mathrm{HCl}$ at $25^{\circ}\mathrm{C}$ is closest to`,
		choices: [
			{
				id: "A",
				text: r$2`$8.00$`
			},
			{
				id: "B",
				text: r$2`$7.00$`
			},
			{
				id: "C",
				text: r$2`$6.98$`
			},
			{
				id: "D",
				text: r$2`$6.00$`
			}
		],
		answer: "C",
		solution: r$2`Water also supplies $\mathrm{H^{+}}$. Charge balance gives
$$[\mathrm{H^{+}}] = 1.0\times 10^{-8}+\frac{1.0\times 10^{-14}}{[\mathrm{H^{+}}]}.$$
With $x = [\mathrm{H^{+}}]$,
$$x^{2}-1.0\times 10^{-8}x-1.0\times 10^{-14} = 0.$$
$$x = \frac{1.0\times 10^{-8}+\sqrt{4.01\times 10^{-14}}}{2} = 1.05\times 10^{-7}\,\mathrm{M}.$$
$$\mathrm{pH} = -\log(1.05\times 10^{-7}) \approx 6.98.$$
The solution is still slightly acidic. Answer: **C**.`
	},
	{
		id: "C7",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Redox reactions and electrochemistry",
		concept: "Extracting a standard electrode potential from $E^{circ}_{mathrm{cell}}$",
		confidence: "High",
		reasoning: "Electrochemistry is the third-heaviest recent chemistry unit (Edurack 2024–26: 6.8% together with redox). One standard-potential subtraction is more likely than a full Nernst integer, which is placed in Section B elsewhere only if needed. Here the Nernst-style item is the conductivity numerical.",
		stem: r$2`The standard emf of the cell $\mathrm{Zn(s)}\,|\,\mathrm{Zn^{2+}(aq)}\,||\,\mathrm{Cu^{2+}(aq)}\,|\,\mathrm{Cu(s)}$ is $1.10\,\mathrm{V}$. If $E^{\circ}(\mathrm{Cu^{2+}/Cu}) = +0.34\,\mathrm{V}$, then $E^{\circ}(\mathrm{Zn^{2+}/Zn})$ is`,
		choices: [
			{
				id: "A",
				text: r$2`$+0.76\,\mathrm{V}$`
			},
			{
				id: "B",
				text: r$2`$-0.76\,\mathrm{V}$`
			},
			{
				id: "C",
				text: r$2`$+1.44\,\mathrm{V}$`
			},
			{
				id: "D",
				text: r$2`$-0.34\,\mathrm{V}$`
			}
		],
		answer: "B",
		solution: r$2`$$E^{\circ}_{\mathrm{cell}} = E^{\circ}_{\mathrm{cathode}}-E^{\circ}_{\mathrm{anode}} = E^{\circ}(\mathrm{Cu^{2+}/Cu})-E^{\circ}(\mathrm{Zn^{2+}/Zn}).$$
$$1.10 = 0.34-E^{\circ}(\mathrm{Zn^{2+}/Zn}).$$
$$E^{\circ}(\mathrm{Zn^{2+}/Zn}) = 0.34-1.10 = -0.76\,\mathrm{V}.$$
Answer: **B**.`
	},
	{
		id: "C8",
		subject: "Chemistry",
		section: "A",
		difficulty: "easy",
		chapter: "Chemical kinetics",
		concept: "Time for 75% completion of a first-order reaction",
		confidence: "High",
		reasoning: "Kinetics is a permanent numerical chapter (about one question a shift over 2022–26). The two-half-life reading of 75% completion is the easy version; the harder integrated-law integer is in Section B.",
		stem: r$2`The half-life of a first-order reaction is $20$ minutes. The time needed for $75\%$ completion of the same reaction is`,
		choices: [
			{
				id: "A",
				text: r$2`$20\,\mathrm{min}$`
			},
			{
				id: "B",
				text: r$2`$30\,\mathrm{min}$`
			},
			{
				id: "C",
				text: r$2`$40\,\mathrm{min}$`
			},
			{
				id: "D",
				text: r$2`$60\,\mathrm{min}$`
			}
		],
		answer: "C",
		solution: r$2`$75\%$ completion leaves $25\% = 1/4$ of the reactant, which is two half-lives.
$$t = 2\times 20 = 40\,\mathrm{min}.$$
For a first-order reaction the half-life does not depend on concentration. Answer: **C**.`
	},
	{
		id: "C9",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Solutions",
		concept: "Relative lowering of vapour pressure",
		confidence: "High",
		reasoning: "Solutions held about 5.5% of 2024–26 Chemistry (24 questions in 2026). Raoult’s law for a non-volatile solute is the most repeated subtopic; colligative-factor items are the usual variation and appear here as the Section B freezing-point integer.",
		stem: r$2`One mole of a non-volatile solute is dissolved in $50\,\mathrm{mol}$ of water. The relative lowering of the vapour pressure of water is`,
		choices: [
			{
				id: "A",
				text: r$2`$1/50$`
			},
			{
				id: "B",
				text: r$2`$1/51$`
			},
			{
				id: "C",
				text: r$2`$50/51$`
			},
			{
				id: "D",
				text: r$2`$1/49$`
			}
		],
		answer: "B",
		solution: r$2`For a non-volatile solute,
$$\frac{P^{\circ}-P}{P^{\circ}} = x_{\text{solute}} = \frac{1}{1+50} = \frac{1}{51}.$$
Option C is the mole fraction of the solvent. Answer: **B**.`
	},
	{
		id: "C10",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Some basic principles of organic chemistry",
		concept: "Inductive effect and acid strength of chloroacetic acids",
		confidence: "High",
		reasoning: "GOC jumped in January 2026 (the unit ‘some basic principles’ was the sharp organic riser that year). Acidity order by $-I$ effect is the NCERT-faithful form of that rise, not a named-reaction memory test.",
		stem: r$2`The correct order of acid strength is`,
		choices: [
			{
				id: "A",
				text: r$2`$\mathrm{CH_3COOH}>\mathrm{ClCH_2COOH}>\mathrm{Cl_2CHCOOH}$`
			},
			{
				id: "B",
				text: r$2`$\mathrm{Cl_2CHCOOH}>\mathrm{ClCH_2COOH}>\mathrm{CH_3COOH}$`
			},
			{
				id: "C",
				text: r$2`$\mathrm{ClCH_2COOH}>\mathrm{Cl_2CHCOOH}>\mathrm{CH_3COOH}$`
			},
			{
				id: "D",
				text: r$2`$\mathrm{CH_3COOH}>\mathrm{Cl_2CHCOOH}>\mathrm{ClCH_2COOH}$`
			}
		],
		answer: "B",
		solution: r$2`Chlorine withdraws electrons by the $-I$ effect and stabilises the carboxylate ion. Two chlorines withdraw more strongly than one.
$$\mathrm{Cl_2CHCOOH}>\mathrm{ClCH_2COOH}>\mathrm{CH_3COOH}.$$
Answer: **B**.`
	},
	{
		id: "C11",
		subject: "Chemistry",
		section: "A",
		difficulty: "difficult",
		chapter: "Some basic principles of organic chemistry",
		concept: "Geometrical isomers of a symmetric conjugated diene",
		confidence: "Medium",
		reasoning: "A second GOC item is justified by the 2025–26 spike, but it should not be another acidity order. Counting geometrical isomers of a symmetric diene is the modification: the ends are identical, so $EZ$ and $ZE$ are the same compound.",
		stem: r$2`The number of geometrical isomers of $\mathrm{CH_3CH{=}CHCH{=}CHCH_3}$ is`,
		choices: [
			{
				id: "A",
				text: "2"
			},
			{
				id: "B",
				text: "3"
			},
			{
				id: "C",
				text: "4"
			},
			{
				id: "D",
				text: "6"
			}
		],
		answer: "B",
		solution: r$2`Each double bond can be $E$ or $Z$, which suggests four combinations: $(2E,4E)$, $(2Z,4Z)$, $(2E,4Z)$ and $(2Z,4E)$.
The two ends of the chain are identical methyl groups, so $(2E,4Z)$ and $(2Z,4E)$ are the same molecule turned end to end.
There is no chiral centre. The distinct geometrical isomers are three. Answer: **B**.`
	},
	{
		id: "C12",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Hydrocarbons",
		concept: "Peroxide-effect addition of HBr to propene",
		confidence: "High",
		reasoning: "Hydrocarbons rose from about 1.3 to about 1.9 questions a shift in 2026 and remain a top-five chemistry unit. Anti-Markovnikov HBr is the reaction NTA returns to; a second hydrocarbon item is the ozonolysis question.",
		stem: r$2`The major product of the reaction of propene with $\mathrm{HBr}$ in the presence of benzoyl peroxide is`,
		choices: [
			{
				id: "A",
				text: "2-bromopropane"
			},
			{
				id: "B",
				text: "1-bromopropane"
			},
			{
				id: "C",
				text: "1,2-dibromopropane"
			},
			{
				id: "D",
				text: "propane"
			}
		],
		answer: "B",
		solution: r$2`Peroxide initiates a free-radical addition of $\mathrm{HBr}$. The bromine atom adds so as to give the more stable secondary radical, and the product is the anti-Markovnikov bromide, 1-bromopropane.
Without peroxide the major product would be 2-bromopropane. $\mathrm{HCl}$ and $\mathrm{HI}$ do not show this peroxide effect. Answer: **B**.`
	},
	{
		id: "C13",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Hydrocarbons",
		concept: "Reductive ozonolysis of an unsymmetrical alkene",
		confidence: "High",
		reasoning: "Ozonolysis is the second hydrocarbon pattern that has survived every syllabus cut since 2019. It tests structure, not a long mechanism.",
		stem: r$2`Reductive ozonolysis of 2-methylbut-2-ene gives`,
		choices: [
			{
				id: "A",
				text: "propanone and ethanal"
			},
			{
				id: "B",
				text: "ethanal only"
			},
			{
				id: "C",
				text: "propanal and methanal"
			},
			{
				id: "D",
				text: "butan-2-one only"
			}
		],
		answer: "A",
		solution: r$2`The alkene is $(\mathrm{CH_3})_2\mathrm{C{=}CHCH_3}$.
Cleavage of the double bond, with reductive work-up, gives $(\mathrm{CH_3})_2\mathrm{C{=}O}$ and $\mathrm{CH_3CHO}$: propanone and ethanal. Answer: **A**.`
	},
	{
		id: "C14",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Organic compounds containing halogens",
		concept: "Substrate that reacts fastest by the $\\mathrm{S_N1}$ path",
		confidence: "Medium",
		reasoning: "Haloalkanes are a smaller unit than oxygen compounds, but one mechanism comparison appears in most shifts. $mathrm{S_N1}$ rate by cation stability is more likely than a named preparation of phenol.",
		stem: r$2`Which compound reacts fastest with aqueous $\mathrm{KOH}$?`,
		choices: [
			{
				id: "A",
				text: r$2`$\mathrm{CH_3CH_2Cl}$`
			},
			{
				id: "B",
				text: r$2`$(\mathrm{CH_3})_3\mathrm{CCl}$`
			},
			{
				id: "C",
				text: r$2`$\mathrm{CH_3Cl}$`
			},
			{
				id: "D",
				text: r$2`$\mathrm{CH_2{=}CHCl}$`
			}
		],
		answer: "B",
		solution: r$2`Aqueous $\mathrm{KOH}$ with an alkyl halide that can form a stable cation proceeds mainly by $\mathrm{S_N1}$.
$(\mathrm{CH_3})_3\mathrm{CCl}$ gives a tertiary carbocation. Methyl and primary chlorides are slow by this route, and vinyl chloride does not form $\mathrm{CH_2{=}CH^{+}}$ readily because the $\mathrm{C-Cl}$ bond has partial double-bond character. Answer: **B**.`
	},
	{
		id: "C15",
		subject: "Chemistry",
		section: "A",
		difficulty: "easy",
		chapter: "Organic compounds containing oxygen",
		concept: "Iodoform test and the $\\mathrm{CH_3CH(OH)-}$ unit",
		confidence: "High",
		reasoning: "Oxygen compounds were still the second-largest chemistry block of 2024–26 (7.5%), even after falling from about 2.2 to 1.6 questions a shift inside 2026. One recognition test is the easy part of that quota.",
		stem: r$2`Which compound gives a positive iodoform test?`,
		choices: [
			{
				id: "A",
				text: r$2`$\mathrm{CH_3CH_2CH_2OH}$`
			},
			{
				id: "B",
				text: r$2`$\mathrm{CH_3CH(OH)CH_3}$`
			},
			{
				id: "C",
				text: r$2`$(\mathrm{CH_3})_3\mathrm{COH}$`
			},
			{
				id: "D",
				text: r$2`$\mathrm{C_6H_5CH_2OH}$`
			}
		],
		answer: "B",
		solution: r$2`The iodoform test is given by methyl ketones and by alcohols that can be oxidised to them, in particular the $\mathrm{CH_3CH(OH)-}$ group.
Propan-2-ol has that group. Propan-1-ol, 2-methylpropan-2-ol and benzyl alcohol do not. Answer: **B**.`
	},
	{
		id: "C16",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Organic compounds containing oxygen",
		concept: "Requirement of an enolisable hydrogen for aldol condensation",
		confidence: "High",
		reasoning: "The second oxygen-compound question should be a carbonyl reaction, which is where this chapter’s marks actually sit. ‘No $alpha$-hydrogen’ is the concept; a full aldol mechanism with heating is the harder variant and is not needed twice.",
		stem: r$2`Which compound does **not** undergo aldol condensation with dilute aqueous alkali?`,
		choices: [
			{
				id: "A",
				text: "ethanal"
			},
			{
				id: "B",
				text: "propanal"
			},
			{
				id: "C",
				text: "benzaldehyde"
			},
			{
				id: "D",
				text: "propanone"
			}
		],
		answer: "C",
		solution: r$2`Aldol condensation needs an acidic hydrogen on the carbon next to the carbonyl, so that an enolate can form.
Benzaldehyde has no $\alpha$-hydrogen. Ethanal, propanal and propanone all have at least one. (Benzaldehyde undergoes Cannizzaro reaction in concentrated alkali.) Answer: **C**.`
	},
	{
		id: "C17",
		subject: "Chemistry",
		section: "A",
		difficulty: "difficult",
		chapter: "Organic compounds containing nitrogen",
		concept: "Aqueous basicity order of methylamines",
		confidence: "High",
		reasoning: "Nitrogen compounds were stable at about 1.4 questions a shift in both 2026 sessions. The aqueous order of methylamines is the NCERT exception (solvation plus inductive effect) and is a better prediction than another preparation of aniline.",
		stem: r$2`In aqueous solution, the correct order of basic strength is`,
		choices: [
			{
				id: "A",
				text: r$2`$(\mathrm{CH_3})_2\mathrm{NH}>\mathrm{CH_3NH_2}>(\mathrm{CH_3})_3\mathrm{N}>\mathrm{NH_3}$`
			},
			{
				id: "B",
				text: r$2`$(\mathrm{CH_3})_3\mathrm{N}>(\mathrm{CH_3})_2\mathrm{NH}>\mathrm{CH_3NH_2}>\mathrm{NH_3}$`
			},
			{
				id: "C",
				text: r$2`$\mathrm{NH_3}>\mathrm{CH_3NH_2}>(\mathrm{CH_3})_2\mathrm{NH}>(\mathrm{CH_3})_3\mathrm{N}$`
			},
			{
				id: "D",
				text: r$2`$\mathrm{CH_3NH_2}>(\mathrm{CH_3})_2\mathrm{NH}>(\mathrm{CH_3})_3\mathrm{N}>\mathrm{NH_3}$`
			}
		],
		answer: "A",
		solution: r$2`In water two effects compete. Methyl groups increase the availability of the lone pair, but solvation of the ammonium ion is better when more hydrogens are attached to nitrogen.
The observed order for the methyl series is
$$(\mathrm{CH_3})_2\mathrm{NH}>\mathrm{CH_3NH_2}>(\mathrm{CH_3})_3\mathrm{N}>\mathrm{NH_3}.$$
Option B is the gas-phase inductive order, not the aqueous order. Answer: **A**.`
	},
	{
		id: "C18",
		subject: "Chemistry",
		section: "A",
		difficulty: "easy",
		chapter: "Biomolecules",
		concept: "Why sucrose is a non-reducing sugar",
		confidence: "High",
		reasoning: "Biomolecules rose from about 0.9 to about 1.4 questions a shift in April 2026. Polymers and environmental chemistry remain deleted; biomolecules does not. The glycosidic lock in sucrose is the NCERT sentence most likely to be asked directly.",
		stem: r$2`Sucrose is a non-reducing sugar because`,
		choices: [
			{
				id: "A",
				text: "it is a disaccharide of glucose and fructose."
			},
			{
				id: "B",
				text: "the anomeric carbons of both monosaccharide units are tied up in the glycosidic bond."
			},
			{
				id: "C",
				text: "it contains a fructose unit."
			},
			{
				id: "D",
				text: "it is optically inactive."
			}
		],
		answer: "B",
		solution: r$2`Sucrose is $\alpha$-D-glucopyranosyl-$(1\to 2)$-$\beta$-D-fructofuranoside. Both anomeric carbons are in the glycosidic bond, so neither ring can open to a free aldehyde or ketone.
Maltose is also a disaccharide but is reducing, so A is not the reason. Sucrose is optically active, so D is false. Answer: **B**.`
	},
	{
		id: "C19",
		subject: "Chemistry",
		section: "A",
		difficulty: "moderate",
		chapter: "Classification of elements and periodicity",
		concept: "Ionic radius in an isoelectronic series",
		confidence: "Medium",
		reasoning: "Periodicity is a smaller unit, usually one question. After the deletion of the s-block chapter, isoelectronic radius is one of the periodicity ideas that still has historical weight and was not over-asked in 2026.",
		stem: r$2`Which ion has the largest radius?`,
		choices: [
			{
				id: "A",
				text: r$2`$\mathrm{Mg^{2+}}$`
			},
			{
				id: "B",
				text: r$2`$\mathrm{Na^{+}}$`
			},
			{
				id: "C",
				text: r$2`$\mathrm{F^{-}}$`
			},
			{
				id: "D",
				text: r$2`$\mathrm{O^{2-}}$`
			}
		],
		answer: "D",
		solution: r$2`$\mathrm{O^{2-}}$, $\mathrm{F^{-}}$, $\mathrm{Na^{+}}$ and $\mathrm{Mg^{2+}}$ are isoelectronic ($10$ electrons).
For the same number of electrons, the ion with the smallest nuclear charge is the largest.
$$r(\mathrm{O^{2-}})>r(\mathrm{F^{-}})>r(\mathrm{Na^{+}})>r(\mathrm{Mg^{2+}}).$$
Answer: **D**.`
	},
	{
		id: "C20",
		subject: "Chemistry",
		section: "A",
		difficulty: "difficult",
		chapter: "p-Block elements",
		concept: "Basicity and $\\mathrm{P-H}$ bonds in oxoacids of phosphorus",
		confidence: "Medium",
		reasoning: "p-Block fell to 18 questions in 2026, below coordination compounds and below its own 2024 count, so it is a comeback candidate rather than a guarantee. January 2026 also used multi-statement inorganic items. Both signals point to one statement-count on phosphorus oxoacids, which are still explicitly in the NCERT p-block that remains.",
		stem: r$2`How many of the following statements are correct?
(i) $\mathrm{H_3PO_2}$ is a monobasic acid.
(ii) $\mathrm{H_3PO_3}$ is a dibasic acid.
(iii) $\mathrm{H_3PO_4}$ is a tribasic acid.
(iv) $\mathrm{H_3PO_2}$ contains two $\mathrm{P-H}$ bonds.`,
		choices: [
			{
				id: "A",
				text: "1"
			},
			{
				id: "B",
				text: "2"
			},
			{
				id: "C",
				text: "3"
			},
			{
				id: "D",
				text: "4"
			}
		],
		answer: "D",
		solution: r$2`Basicity equals the number of $\mathrm{OH}$ groups, not the number of hydrogen atoms.
$\mathrm{H_3PO_2}$ has one $\mathrm{P-OH}$ and two $\mathrm{P-H}$ bonds, so it is monobasic. Statement (i) and (iv) are correct.
$\mathrm{H_3PO_3}$ has two $\mathrm{P-OH}$ bonds, so it is dibasic. Statement (ii) is correct.
$\mathrm{H_3PO_4}$ has three $\mathrm{P-OH}$ bonds, so it is tribasic. Statement (iii) is correct.
All four statements are correct. Answer: **D**.`
	},
	{
		id: "C21",
		subject: "Chemistry",
		section: "B",
		difficulty: "moderate",
		chapter: "Redox reactions and electrochemistry",
		concept: "Molar conductivity from specific conductance",
		confidence: "High",
		reasoning: "Electrochemistry’s numerical half is usually $Lambda_m = 1000kappa/C$ or a Nernst evaluation. The conductivity form gives a clean integer and matches the chapter’s weight.",
		stem: r$2`The specific conductance of a $0.010\,\mathrm{M}$ aqueous solution of $\mathrm{KCl}$ is $1.4\times 10^{-3}\,\mathrm{S\,cm^{-1}}$. Its molar conductivity, in $\mathrm{S\,cm^{2}\,mol^{-1}}$, is`,
		answer: "140",
		solution: r$2`$$\Lambda_m = \frac{1000\,\kappa}{C} = \frac{1000\times 1.4\times 10^{-3}}{0.010} = 140\,\mathrm{S\,cm^{2}\,mol^{-1}}.$$
Answer: **140**.`
	},
	{
		id: "C22",
		subject: "Chemistry",
		section: "B",
		difficulty: "moderate",
		chapter: "Chemical kinetics",
		concept: "Time for 90% completion when $k$ is given as $2.303\\times 10^{-3}$",
		confidence: "High",
		reasoning: "A first-order time calculation is among the most repeated Section B templates since numericals became compulsory and negatively marked. The constant is chosen so the answer is exact rather than a rounding exercise.",
		stem: r$2`The rate constant of a first-order reaction is $2.303\times 10^{-3}\,\mathrm{s^{-1}}$. The time, in seconds, required for $90\%$ completion of the reaction is`,
		answer: "1000",
		solution: r$2`$$k = \frac{2.303}{t}\log\frac{a}{a-x}.$$
For $90\%$ completion, $a/(a-x) = 10$ and $\log 10 = 1$.
$$t = \frac{2.303}{2.303\times 10^{-3}} = 1000\,\mathrm{s}.$$
Answer: **1000**.`
	},
	{
		id: "C23",
		subject: "Chemistry",
		section: "B",
		difficulty: "moderate",
		chapter: "Equilibrium",
		concept: "Evaluation of $K_c$ from equilibrium concentrations",
		confidence: "High",
		reasoning: "With equilibrium up in April 2026, a direct $K_c$ substitution is the fair Section B partner of the $K_p$ multiple-choice item. It is intentionally shorter than C5.",
		stem: r$2`At equilibrium for $2\mathrm{SO_2(g)}+\mathrm{O_2(g)}\rightleftharpoons 2\mathrm{SO_3(g)}$, the concentrations are $[\mathrm{SO_2}] = 0.20\,\mathrm{M}$, $[\mathrm{O_2}] = 0.10\,\mathrm{M}$ and $[\mathrm{SO_3}] = 0.40\,\mathrm{M}$. The value of $K_c$ is`,
		answer: "40",
		solution: r$2`$$K_c = \frac{[\mathrm{SO_3}]^{2}}{[\mathrm{SO_2}]^{2}[\mathrm{O_2}]} = \frac{(0.40)^{2}}{(0.20)^{2}(0.10)} = \frac{0.16}{0.004} = 40.$$
Answer: **40**.`
	},
	{
		id: "C24",
		subject: "Chemistry",
		section: "B",
		difficulty: "moderate",
		chapter: "Coordination compounds",
		concept: "Unpaired electrons in a high-spin octahedral complex of $\\mathrm{Co^{3+}}$",
		confidence: "High",
		reasoning: "Coordination compounds were the single largest chemistry chapter of 2024–26 (7.8%, and 40 questions in 2026). Unpaired electrons in $[mathrm{CoF_6}]^{3-}$ is the high-spin counterpart of the over-used $[mathrm{Fe(CN)_6}]^{3-}$ item.",
		stem: r$2`The number of unpaired electrons in $[\mathrm{CoF_6}]^{3-}$ is`,
		answer: "4",
		solution: r$2`Cobalt in the $+3$ state is $d^{6}$. Fluoride is a weak-field ligand, so the complex is high-spin octahedral.
The configuration is $t_{2g}^{4}\,e_g^{2}$: four unpaired electrons.
(The strong-field analogue $[\mathrm{Co(CN)_6}]^{3-}$ would be $t_{2g}^{6}$ and diamagnetic.) Answer: **4**.`
	},
	{
		id: "C25",
		subject: "Chemistry",
		section: "B",
		difficulty: "difficult",
		chapter: "Solutions",
		concept: "Molality from a measured freezing-point depression",
		confidence: "Medium",
		reasoning: "A second solutions item, and the harder of the two, follows the chapter’s steady 5% share. The question asks for $100$ times the molality so that the NTA integer key is exact, which is how several 2025–26 colligative numericals were framed.",
		stem: r$2`An aqueous solution of a non-volatile, non-electrolyte solute freezes at $-0.186^{\circ}\mathrm{C}$. $K_f$ for water is $1.86\,\mathrm{K\,kg\,mol^{-1}}$. The molality of the solution, multiplied by $100$, is`,
		answer: "10",
		solution: r$2`For a non-electrolyte, $i=1$ and
$$\Delta T_f = K_f\,m.$$
$$m = \frac{0.186}{1.86} = 0.10\,\mathrm{mol\,kg^{-1}}.$$
$$100m = 10.$$
Answer: **10**.`
	}
];
var r$1 = String.raw;
var maths = [
	{
		id: "M1",
		subject: "Mathematics",
		section: "A",
		difficulty: "easy",
		chapter: "Sets, relations and functions",
		concept: "One-one and onto character of $f(x)=x^{2}$ on $\\mathbb{R}$",
		confidence: "High",
		reasoning: "Sets, relations and functions rose through 2024–26 and were heavy in January 2026 (about 2.1 questions a shift) before easing in April (about 1.4). One direct mapping question is the durable part of that chapter, not a large relation-counting drill.",
		stem: r$1`The function $f:\mathbb{R}\to\mathbb{R}$ defined by $f(x)=x^{2}$ is`,
		choices: [
			{
				id: "A",
				text: "one-one and onto"
			},
			{
				id: "B",
				text: "many-one and into"
			},
			{
				id: "C",
				text: "one-one and into"
			},
			{
				id: "D",
				text: "many-one and onto"
			}
		],
		answer: "B",
		solution: r$1`$f(1)=f(-1)$, so $f$ is not one-one.
The range is $[0,\infty)$, which is a proper subset of the codomain $\mathbb{R}$, so $f$ is into, not onto.
Hence $f$ is many-one and into. Answer: **B**.`
	},
	{
		id: "M2",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Complex numbers and quadratic equations",
		concept: "Modulus and principal argument of a quotient",
		confidence: "High",
		reasoning: "This combined unit held near two questions a shift in both 2026 sessions (about 1.9 then 2.1) and is 7.2% of 2024–26 mathematics. A short modulus-argument simplification is the Main version; lengthy loci are less common than they were a decade ago.",
		stem: r$1`If $z=\dfrac{1+i}{1-i}$, then`,
		choices: [
			{
				id: "A",
				text: r$1`$|z|=1$ and $\arg z=\pi/2$`
			},
			{
				id: "B",
				text: r$1`$|z|=\sqrt{2}$ and $\arg z=\pi/4$`
			},
			{
				id: "C",
				text: r$1`$|z|=1$ and $\arg z=\pi/4$`
			},
			{
				id: "D",
				text: r$1`$|z|=\sqrt{2}$ and $\arg z=\pi/2$`
			}
		],
		answer: "A",
		solution: r$1`$$z=\frac{1+i}{1-i}\cdot\frac{1+i}{1+i}=\frac{(1+i)^{2}}{2}=\frac{1+2i-1}{2}=i.$$
Thus $|z|=1$ and the principal argument is $\pi/2$. Answer: **A**.`
	},
	{
		id: "M3",
		subject: "Mathematics",
		section: "A",
		difficulty: "easy",
		chapter: "Complex numbers and quadratic equations",
		concept: "Sum of squares of roots from the elementary symmetric sums",
		confidence: "High",
		reasoning: "The same unit supports a second, easier question. Root identities are the quadratic half of a chapter whose complex half is M2. Together they match the observed two-question load.",
		stem: r$1`If $\alpha$ and $\beta$ are the roots of $x^{2}-5x+6=0$, then $\alpha^{2}+\beta^{2}$ equals`,
		choices: [
			{
				id: "A",
				text: "11"
			},
			{
				id: "B",
				text: "13"
			},
			{
				id: "C",
				text: "25"
			},
			{
				id: "D",
				text: "1"
			}
		],
		answer: "B",
		solution: r$1`$\alpha+\beta=5$ and $\alpha\beta=6$.
$$\alpha^{2}+\beta^{2}=(\alpha+\beta)^{2}-2\alpha\beta=25-12=13.$$
Answer: **B**.`
	},
	{
		id: "M4",
		subject: "Mathematics",
		section: "A",
		difficulty: "difficult",
		chapter: "Matrices and determinants",
		concept: "Determinant of a scalar multiple of the inverse",
		confidence: "High",
		reasoning: "Matrices and determinants rose from about 1.5 to about 2.0 questions a shift in April 2026. The determinant identity $det(cA)=c^{n}det A$, applied to an inverse, is the trap that replaced routine $2	imes 2$ multiplication.",
		stem: r$1`Let $A$ be a $2\times 2$ matrix with $\det A=3$, and let $B=2A^{-1}$. Then $\det B$ equals`,
		choices: [
			{
				id: "A",
				text: r$1`$4/3$`
			},
			{
				id: "B",
				text: r$1`$2/3$`
			},
			{
				id: "C",
				text: "6"
			},
			{
				id: "D",
				text: "4"
			}
		],
		answer: "A",
		solution: r$1`$\det(A^{-1})=1/\det A=1/3$.
For an $n\times n$ matrix, $\det(cM)=c^{n}\det M$. Here $n=2$ and $c=2$, so
$$\det B=\det(2A^{-1})=2^{2}\cdot\frac{1}{3}=\frac{4}{3}.$$
The common error is to multiply the determinant by $2$ only once. Answer: **A**.`
	},
	{
		id: "M5",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Matrices and determinants",
		concept: "Vanishing of a determinant for a non-trivial solution",
		confidence: "High",
		reasoning: "The second matrix slot is a $3	imes 3$ condition for a non-trivial solution. That pairing — one property, one determinant condition — matches the April 2026 increase better than two multiplication exercises.",
		stem: r$1`The homogeneous system
$$x+y+z=0,\qquad x+2y+3z=0,\qquad x+3y+kz=0$$
has a non-trivial solution if $k$ equals`,
		choices: [
			{
				id: "A",
				text: "3"
			},
			{
				id: "B",
				text: "4"
			},
			{
				id: "C",
				text: "5"
			},
			{
				id: "D",
				text: "6"
			}
		],
		answer: "C",
		solution: r$1`A non-trivial solution exists when the coefficient determinant is zero.
$$\begin{vmatrix}1&1&1\\1&2&3\\1&3&k\end{vmatrix}
=1(2k-9)-1(k-3)+1(3-2)=2k-9-k+3+1=k-5.$$
Hence $k-5=0$, so $k=5$. Answer: **C**.`
	},
	{
		id: "M6",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Permutations and combinations",
		concept: "Committee with a restriction, counted by complement",
		confidence: "Medium",
		reasoning: "Permutations and combinations sit near one question a shift (5% of 2024–26 mathematics). ‘At least one’ by complement is the form that still appears; very long word-rearrangements have become rarer in Main.",
		stem: r$1`A committee of $3$ persons is to be chosen from $5$ men and $4$ women so that it contains at least one woman. The number of ways of doing this is`,
		choices: [
			{
				id: "A",
				text: "60"
			},
			{
				id: "B",
				text: "74"
			},
			{
				id: "C",
				text: "84"
			},
			{
				id: "D",
				text: "40"
			}
		],
		answer: "B",
		solution: r$1`Total committees: $\binom{9}{3}=84$.
Committees with no woman: $\binom{5}{3}=10$.
Committees with at least one woman: $84-10=74$. Answer: **B**.`
	},
	{
		id: "M7",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Binomial theorem",
		concept: "Term independent of $x$ in $(x+1/x)^{10}$",
		confidence: "Medium",
		reasoning: "Binomial theorem remains a one-question chapter. The independent term is more characteristic of recent Main papers than a full expansion. It is Class 11 algebra, which carried about 59% of 2026 mathematics.",
		stem: r$1`The term independent of $x$ in the expansion of $\left(x+\dfrac{1}{x}\right)^{10}$ is`,
		choices: [
			{
				id: "A",
				text: "120"
			},
			{
				id: "B",
				text: "210"
			},
			{
				id: "C",
				text: "252"
			},
			{
				id: "D",
				text: "126"
			}
		],
		answer: "C",
		solution: r$1`The general term is
$$T_{r+1}=\binom{10}{r}x^{10-r}\left(\frac{1}{x}\right)^{r}=\binom{10}{r}x^{10-2r}.$$
This is independent of $x$ when $10-2r=0$, so $r=5$.
$$\binom{10}{5}=252.$$
Answer: **C**.`
	},
	{
		id: "M8",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Sequence and series",
		concept: "Recovering the $n$th term from the sum of $n$ terms",
		confidence: "High",
		reasoning: "Sequences and series were steady at about 1.8–1.9 questions a shift in 2026 and about 7% of 2024–26 mathematics. $a_n=S_n-S_{n-1}$ is the operation students skip when the sum is given as a quadratic.",
		stem: r$1`The sum of the first $n$ terms of a sequence is $S_n=n^{2}+n$. The $n$th term of the sequence is`,
		choices: [
			{
				id: "A",
				text: r$1`$n^{2}$`
			},
			{
				id: "B",
				text: r$1`$2n$`
			},
			{
				id: "C",
				text: r$1`$2n+1$`
			},
			{
				id: "D",
				text: r$1`$n$`
			}
		],
		answer: "B",
		solution: r$1`$a_n=S_n-S_{n-1}$ for $n\ge 1$, with $S_0=0$.
$$S_{n-1}=(n-1)^{2}+(n-1)=n^{2}-2n+1+n-1=n^{2}-n.$$
$$a_n=(n^{2}+n)-(n^{2}-n)=2n.$$
Check: $S_n=\sum_{k=1}^{n}2k=2\cdot n(n+1)/2=n^{2}+n$. Answer: **B**.`
	},
	{
		id: "M9",
		subject: "Mathematics",
		section: "A",
		difficulty: "difficult",
		chapter: "Limit, continuity and differentiability",
		concept: "Standard limit of $(\\tan x-\\sin x)/x^{3}$",
		confidence: "High",
		reasoning: "Limits and continuity remain a top-three mathematics block (8.9% in 2024–26) even though the share fell inside that window. A three-factor standard limit is the difficult end of what Main actually asks; $epsilon$–$delta$ proofs are not.",
		stem: r$1`$$\lim_{x\to 0}\frac{\tan x-\sin x}{x^{3}}$$ equals`,
		choices: [
			{
				id: "A",
				text: "0"
			},
			{
				id: "B",
				text: r$1`$1/2$`
			},
			{
				id: "C",
				text: "1"
			},
			{
				id: "D",
				text: r$1`$1/6$`
			}
		],
		answer: "B",
		solution: r$1`$$\tan x-\sin x=\sin x\left(\frac{1}{\cos x}-1\right)=\frac{\sin x(1-\cos x)}{\cos x}.$$
$$1-\cos x=2\sin^{2}(x/2),$$
so
$$\frac{\tan x-\sin x}{x^{3}}=\frac{\sin x}{x}\cdot\frac{1}{\cos x}\cdot\frac{2\sin^{2}(x/2)}{x^{2}}
=\frac{\sin x}{x}\cdot\frac{1}{\cos x}\cdot\frac{1}{2}\left(\frac{\sin(x/2)}{x/2}\right)^{2}.$$
The limit is $1\cdot 1\cdot\tfrac12\cdot 1=\tfrac12$. Answer: **B**.`
	},
	{
		id: "M10",
		subject: "Mathematics",
		section: "A",
		difficulty: "easy",
		chapter: "Limit, continuity and differentiability",
		concept: "Removing a removable discontinuity",
		confidence: "High",
		reasoning: "The second calculus-of-limits slot in a typical shift is a removable discontinuity, deliberately easier than the standard-limit question. The chapter’s two-question load is historical, not a 2026 invention.",
		stem: r$1`The function
$$f(x)=\begin{cases}(x^{2}-4)/(x-2), & x\neq 2,\\ k, & x=2\end{cases}$$
is continuous at $x=2$ if $k$ equals`,
		choices: [
			{
				id: "A",
				text: "0"
			},
			{
				id: "B",
				text: "2"
			},
			{
				id: "C",
				text: "4"
			},
			{
				id: "D",
				text: "no such $k$ exists"
			}
		],
		answer: "C",
		solution: r$1`For $x\neq 2$, $(x^{2}-4)/(x-2)=x+2$.
$$\lim_{x\to 2}f(x)=4.$$
Continuity requires $k=4$. Answer: **C**.`
	},
	{
		id: "M11",
		subject: "Mathematics",
		section: "A",
		difficulty: "difficult",
		chapter: "Limit, continuity and differentiability",
		concept: "Recovering a differentiable function from Cauchy's equation with a product term",
		confidence: "Medium",
		reasoning: "A third differentiability item would over-weight a chapter whose share is falling. This question is kept because it mixes the functional equation with differentiation, a combination Main has used when it wants one harder calculus idea without a long integral. Confidence is medium: the slot could instead be a straight application of derivatives.",
		stem: r$1`A differentiable function $f:\mathbb{R}\to\mathbb{R}$ satisfies
$$f(x+y)=f(x)+f(y)+2xy$$
for all real $x,y$, and $f'(0)=1$. Then $f(2)$ equals`,
		choices: [
			{
				id: "A",
				text: "2"
			},
			{
				id: "B",
				text: "4"
			},
			{
				id: "C",
				text: "6"
			},
			{
				id: "D",
				text: "8"
			}
		],
		answer: "C",
		solution: r$1`Put $x=y=0$: $f(0)=2f(0)$, so $f(0)=0$.
$$f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}=\lim_{h\to 0}\frac{f(h)+2xh}{h}=f'(0)+2x=1+2x.$$
$$f(x)=x+x^{2}+C.$$
$f(0)=0$ gives $C=0$. Thus $f(2)=2+4=6$.
Check: $(x+y)^{2}+(x+y)=x^{2}+x+y^{2}+y+2xy$. Answer: **C**.`
	},
	{
		id: "M12",
		subject: "Mathematics",
		section: "A",
		difficulty: "difficult",
		chapter: "Statistics and probability",
		concept: "Bayes’ theorem with two equally likely urns",
		confidence: "High",
		reasoning: "Probability is inside a block that held about 6.4% of 2024–26 mathematics. Conditional probability is the part that decides ranks; a classical ‘both red’ count is kept as the easier partner. Bayes on two urns is the difficult form Main still finishes inside three minutes.",
		stem: r$1`Urn A contains $3$ red balls and $2$ blue balls. Urn B contains $1$ red ball and $4$ blue balls. An urn is chosen at random and one ball is drawn from it. If the ball is red, the probability that it came from urn A is`,
		choices: [
			{
				id: "A",
				text: r$1`$1/2$`
			},
			{
				id: "B",
				text: r$1`$3/5$`
			},
			{
				id: "C",
				text: r$1`$3/4$`
			},
			{
				id: "D",
				text: r$1`$2/3$`
			}
		],
		answer: "C",
		solution: r$1`$P(A)=P(B)=\tfrac12$, $P(R\mid A)=3/5$, $P(R\mid B)=1/5$.
$$P(R)=\tfrac12\cdot\tfrac35+\tfrac12\cdot\tfrac15=\tfrac{3}{10}+\tfrac{1}{10}=\tfrac{2}{5}.$$
$$P(A\mid R)=\frac{P(R\mid A)P(A)}{P(R)}=\frac{3/10}{2/5}=\frac{3}{4}.$$
Answer: **C**.`
	},
	{
		id: "M13",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Differential equations",
		concept: "Linear first-order equation with an initial condition",
		confidence: "High",
		reasoning: "Differential equations rose from about 0.9 to about 1.2 questions a shift in April 2026. A linear equation with an integrating factor, evaluated through one initial condition, is the whole question Main usually sets.",
		stem: r$1`The solution of $\dfrac{dy}{dx}+y=e^{-x}$ satisfying $y(0)=1$ is`,
		choices: [
			{
				id: "A",
				text: r$1`$y=(x+1)e^{-x}$`
			},
			{
				id: "B",
				text: r$1`$y=(x-1)e^{-x}$`
			},
			{
				id: "C",
				text: r$1`$y=xe^{-x}$`
			},
			{
				id: "D",
				text: r$1`$y=(x+1)e^{x}$`
			}
		],
		answer: "A",
		solution: r$1`The integrating factor is $e^{\int 1\,dx}=e^{x}$.
$$\frac{d}{dx}(ye^{x})=1 \Rightarrow ye^{x}=x+C.$$
$y(0)=1$ gives $C=1$. Hence $y=(x+1)e^{-x}$. Answer: **A**.`
	},
	{
		id: "M14",
		subject: "Mathematics",
		section: "A",
		difficulty: "easy",
		chapter: "Coordinate geometry",
		concept: "Distance of the origin from a line",
		confidence: "High",
		reasoning: "Coordinate geometry is the largest mathematics chapter of 2024–26 (13.5%) and was about 3.8–3.9 questions a shift in both 2026 sessions. Four coordinate items are therefore the spine of the prediction: line, circle, parabola, hyperbola.",
		stem: r$1`The distance of the origin from the line $3x+4y-10=0$ is`,
		choices: [
			{
				id: "A",
				text: "1"
			},
			{
				id: "B",
				text: "2"
			},
			{
				id: "C",
				text: "5"
			},
			{
				id: "D",
				text: "10"
			}
		],
		answer: "B",
		solution: r$1`$$\text{Distance}=\frac{|3(0)+4(0)-10|}{\sqrt{3^{2}+4^{2}}}=\frac{10}{5}=2.$$
Answer: **B**.`
	},
	{
		id: "M15",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Coordinate geometry",
		concept: "Length of the tangent from an external point",
		confidence: "High",
		reasoning: "Circle geometry is the second coordinate staple. Tangent length, rather than a family of circles, is the calculation that fits the time limit.",
		stem: r$1`The length of the tangent from the point $(6,8)$ to the circle $x^{2}+y^{2}-4x-6y-12=0$ is`,
		choices: [
			{
				id: "A",
				text: "3"
			},
			{
				id: "B",
				text: "4"
			},
			{
				id: "C",
				text: "5"
			},
			{
				id: "D",
				text: r$1`$\sqrt{41}$`
			}
		],
		answer: "B",
		solution: r$1`Centre $(2,3)$ and radius $\sqrt{4+9+12}=5$.
Distance from the centre to $(6,8)$:
$$\sqrt{(6-2)^{2}+(8-3)^{2}}=\sqrt{16+25}=\sqrt{41}.$$
Tangent length $=\sqrt{41-25}=4$. Option D is the distance to the centre, not the tangent. Answer: **B**.`
	},
	{
		id: "M16",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Coordinate geometry",
		concept: "Tangent to a parabola at a point given in parametric form",
		confidence: "High",
		reasoning: "A parabola tangent is the third coordinate question and the one most often missed because the point must be matched to the parameter before the formula is used.",
		stem: r$1`The equation of the tangent to the parabola $y^{2}=16x$ at the point $(4,8)$ is`,
		choices: [
			{
				id: "A",
				text: r$1`$y=x+4$`
			},
			{
				id: "B",
				text: r$1`$y=x+8$`
			},
			{
				id: "C",
				text: r$1`$y=2x+4$`
			},
			{
				id: "D",
				text: r$1`$x+y=4$`
			}
		],
		answer: "A",
		solution: r$1`Here $4a=16$, so $a=4$. The point $(at^{2},2at)=(4t^{2},8t)$ equals $(4,8)$ when $t=1$.
The tangent at $t$ is $ty=x+at^{2}$, so
$$y=x+4.$$
Answer: **A**.`
	},
	{
		id: "M17",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Coordinate geometry",
		concept: "Eccentricity of a horizontal hyperbola",
		confidence: "High",
		reasoning: "The fourth coordinate slot is a conic parameter. Hyperbola eccentricity is slightly less drilled than the ellipse $e=sqrt{1-b^{2}/a^{2}}$, which makes it the better prediction inside an already heavy chapter: same idea, the sign inside the square root changed.",
		stem: r$1`The eccentricity of the hyperbola $\dfrac{x^{2}}{16}-\dfrac{y^{2}}{9}=1$ is`,
		choices: [
			{
				id: "A",
				text: r$1`$5/3$`
			},
			{
				id: "B",
				text: r$1`$5/4$`
			},
			{
				id: "C",
				text: r$1`$4/5$`
			},
			{
				id: "D",
				text: r$1`$3/4$`
			}
		],
		answer: "B",
		solution: r$1`$a^{2}=16$, $b^{2}=9$.
$$e=\sqrt{1+\frac{b^{2}}{a^{2}}}=\sqrt{1+\frac{9}{16}}=\sqrt{\frac{25}{16}}=\frac{5}{4}.$$
Option C would be the eccentricity of the ellipse $x^{2}/25+y^{2}/16=1$ misread as this curve. Answer: **B**.`
	},
	{
		id: "M18",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Three-dimensional geometry",
		concept: "Direction cosines of a line through two points",
		confidence: "High",
		reasoning: "Three-dimensional geometry rose from about 1.3 to about 1.8 questions a shift in April 2026, after a weak 2025. Direction cosines are the entry question; a second, harder 3D idea is reserved for the area numerical’s coordinate partner and the vector volume.",
		stem: r$1`The direction cosines of the line joining $(1,2,3)$ and $(3,6,7)$ are`,
		choices: [
			{
				id: "A",
				text: r$1`$\dfrac{1}{3},\dfrac{2}{3},\dfrac{2}{3}$`
			},
			{
				id: "B",
				text: r$1`$\dfrac{1}{2},\dfrac{1}{2},\dfrac{1}{2}$`
			},
			{
				id: "C",
				text: r$1`$\dfrac{2}{3},\dfrac{2}{3},\dfrac{1}{3}$`
			},
			{
				id: "D",
				text: r$1`$\dfrac{1}{\sqrt{3}},\dfrac{1}{\sqrt{3}},\dfrac{1}{\sqrt{3}}$`
			}
		],
		answer: "A",
		solution: r$1`Direction ratios: $\langle 2,4,4\rangle$.
Magnitude: $\sqrt{4+16+16}=6$.
Direction cosines: $\langle 2/6,\ 4/6,\ 4/6\rangle=\langle 1/3,\ 2/3,\ 2/3\rangle$.
They satisfy $(1/3)^{2}+(2/3)^{2}+(2/3)^{2}=1$. Answer: **A**.`
	},
	{
		id: "M19",
		subject: "Mathematics",
		section: "A",
		difficulty: "moderate",
		chapter: "Vector algebra",
		concept: "Magnitude of a sum from the dot product",
		confidence: "Medium",
		reasoning: "Vector algebra eased from about 1.5 to about 1.1 questions a shift in 2026, so this paper keeps one vector question in Section A and puts the scalar triple product in Section B rather than forcing two similar dot-product items.",
		stem: r$1`If $|\vec a|=2$, $|\vec b|=3$ and $\vec a\cdot\vec b=3$, then $|\vec a+\vec b|$ equals`,
		choices: [
			{
				id: "A",
				text: "5"
			},
			{
				id: "B",
				text: r$1`$\sqrt{13}$`
			},
			{
				id: "C",
				text: r$1`$\sqrt{19}$`
			},
			{
				id: "D",
				text: "7"
			}
		],
		answer: "C",
		solution: r$1`$$|\vec a+\vec b|^{2}=|\vec a|^{2}+|\vec b|^{2}+2\vec a\cdot\vec b=4+9+6=19.$$
$$|\vec a+\vec b|=\sqrt{19}.$$
Answer: **C**.`
	},
	{
		id: "M20",
		subject: "Mathematics",
		section: "A",
		difficulty: "easy",
		chapter: "Statistics and probability",
		concept: "Classical probability of two red balls",
		confidence: "High",
		reasoning: "The probability block supports a second, easier question beside Bayes. Classical selection has been in every mathematics paper of the last seven reported years.",
		stem: r$1`A bag contains $4$ red balls and $6$ black balls. Two balls are drawn at random. The probability that both are red is`,
		choices: [
			{
				id: "A",
				text: r$1`$2/15$`
			},
			{
				id: "B",
				text: r$1`$4/25$`
			},
			{
				id: "C",
				text: r$1`$2/5$`
			},
			{
				id: "D",
				text: r$1`$1/15$`
			}
		],
		answer: "A",
		solution: r$1`$$\frac{\binom{4}{2}}{\binom{10}{2}}=\frac{6}{45}=\frac{2}{15}.$$
Answer: **A**.`
	},
	{
		id: "M21",
		subject: "Mathematics",
		section: "B",
		difficulty: "moderate",
		chapter: "Sets, relations and functions",
		concept: "Number of surjective functions onto a two-element set",
		confidence: "Medium",
		reasoning: "January 2026 mathematics was about 60% Class 11, led by functions, sequences and coordinate geometry. A surjection count is the Section B form of that Class 11 weight, and it is small enough to survive negative marking.",
		stem: r$1`The number of surjective (onto) functions from a set of $3$ elements to a set of $2$ elements is`,
		answer: "6",
		solution: r$1`Total functions: $2^{3}=8$.
The two constant functions are not surjective. Every other function hits both elements.
By inclusion-exclusion,
$$2^{3}-\binom{2}{1}1^{3}=8-2=6.$$
Equivalently, choose which one of the three elements is sent alone to one output: $\binom{3}{1}=3$ choices of the singleton, and $2$ choices of which output it receives, giving $6$. Answer: **6**.`
	},
	{
		id: "M22",
		subject: "Mathematics",
		section: "B",
		difficulty: "moderate",
		chapter: "Binomial theorem",
		concept: "A specified coefficient in $(1+2x)^{6}$",
		confidence: "Medium",
		reasoning: "A second binomial item would be too many in Section A, so the coefficient with a substituted term is the integer question. It rewards the same chapter without repeating the independent-term idea.",
		stem: r$1`The coefficient of $x^{3}$ in the expansion of $(1+2x)^{6}$ is`,
		answer: "160",
		solution: r$1`The general term is $\binom{6}{r}(2x)^{r}=\binom{6}{r}2^{r}x^{r}$.
For $r=3$,
$$\binom{6}{3}\cdot 2^{3}=20\times 8=160.$$
Answer: **160**.`
	},
	{
		id: "M23",
		subject: "Mathematics",
		section: "B",
		difficulty: "moderate",
		chapter: "Vector algebra",
		concept: "Volume of a parallelepiped as a scalar triple product",
		confidence: "Medium",
		reasoning: "Vectors and 3D geometry are often fused in one integer. The scalar triple product is that fusion, and it matches the April rise in 3D better than a second pure direction-cosine question.",
		stem: r$1`Let $\vec a=\hat\imath+\hat\jmath$, $\vec b=\hat\jmath+\hat k$ and $\vec c=\hat k+\hat\imath$. The volume of the parallelepiped formed by $\vec a$, $\vec b$ and $\vec c$ is`,
		answer: "2",
		solution: r$1`$$\vec b\times\vec c=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\0&1&1\\1&0&1\end{vmatrix}=\hat\imath(1)-\hat\jmath(-1)+\hat k(-1)=\hat\imath+\hat\jmath-\hat k.$$
$$\vec a\cdot(\vec b\times\vec c)=1+1+0=2.$$
The volume is the absolute value, $2$. Answer: **2**.`
	},
	{
		id: "M24",
		subject: "Mathematics",
		section: "B",
		difficulty: "difficult",
		chapter: "Statistics and probability",
		concept: "Probability that three specified people sit together, reported as $p+q$",
		confidence: "High",
		reasoning: "The $p/q$ in lowest terms, then $p+q$, is the integer format NTA has used heavily since Section B became compulsory. A ‘together’ seating restriction is long enough to be the difficult probability item and still finishes in a few lines.",
		stem: r$1`Five boys and three girls are seated at random in a row. The probability that the three girls sit together is $p/q$ in lowest terms. The value of $p+q$ is`,
		answer: "31",
		solution: r$1`Treat the three girls as one block. The block and the five boys are $6$ units, which can be arranged in $6!$ ways, and the girls inside the block in $3!$ ways.
Total arrangements: $8!$.
$$P=\frac{6!\,3!}{8!}=\frac{6}{8\times 7}=\frac{3}{28}.$$
The fraction is already in lowest terms, so $p+q=3+28=31$. Answer: **31**.`
	},
	{
		id: "M25",
		subject: "Mathematics",
		section: "B",
		difficulty: "difficult",
		chapter: "Integral calculus",
		concept: "Area between a parabola and a sideways parabola, reported as $p+q$",
		confidence: "High",
		reasoning: "Integral calculus is the second-largest mathematics chapter of 2024–26 (11.1%), even after a dip from about 3.1 to 2.4 questions a shift inside 2026. Area between two standard parabolas is the multi-step integer that represents that weight without a long indefinite-integral trick.",
		stem: r$1`The area of the region bounded by the curves $y^{2}=4x$ and $x^{2}=4y$ is $p/q$ in lowest terms. The value of $p+q$ is`,
		answer: "19",
		solution: r$1`The curves meet where $x=y^{2}/4$ and $y=x^{2}/4$.
Substituting, $x=(x^{2}/4)^{2}/4=x^{4}/64$, so $x^{4}-64x=0$, hence $x(x^{3}-64)=0$.
The intersection points in the first quadrant and the origin are $(0,0)$ and $(4,4)$.
For $0\le x\le 4$ the upper curve is $y=2\sqrt{x}$ and the lower curve is $y=x^{2}/4$.
$$A=\int_{0}^{4}\left(2x^{1/2}-\frac{x^{2}}{4}\right)dx=\left[\frac{4}{3}x^{3/2}-\frac{x^{3}}{12}\right]_{0}^{4}=\frac{4}{3}\cdot 8-\frac{64}{12}=\frac{32}{3}-\frac{16}{3}=\frac{16}{3}.$$
Thus $p+q=16+3=19$. Answer: **19**.`
	}
];
var r = String.raw;
var questions = [
	...[
		{
			id: "P1",
			subject: "Physics",
			section: "A",
			difficulty: "easy",
			chapter: "Units and measurements",
			concept: "Maximum percentage error in a derived quantity",
			confidence: "High",
			reasoning: "Error analysis is a near-permanent one-question slot (about 4.8% of 2026 Physics, present in both sessions). NTA keeps it short and formula-driven.",
			stem: r`The percentage errors in the measurement of mass and radius of a uniform solid sphere are $2\%$ and $1\%$ respectively. The maximum percentage error in the calculated density is`,
			choices: [
				{
					id: "A",
					text: r`$3\%$`
				},
				{
					id: "B",
					text: r`$4\%$`
				},
				{
					id: "C",
					text: r`$5\%$`
				},
				{
					id: "D",
					text: r`$6\%$`
				}
			],
			answer: "C",
			solution: r`Density $\rho = m/(\tfrac{4}{3}\pi r^{3})$, so
$$\frac{\Delta\rho}{\rho}\times 100 = \left(\frac{\Delta m}{m}+3\frac{\Delta r}{r}\right)\times 100 = (2+3\times 1)\% = 5\%.$$
The constant factors do not contribute. Answer: **C**.`
		},
		{
			id: "P2",
			subject: "Physics",
			section: "A",
			difficulty: "difficult",
			chapter: "Kinematics",
			concept: "Distance versus displacement under constant deceleration",
			confidence: "Medium",
			reasoning: "Kinematics stayed near one question a shift in 2026 (21 questions across both sessions). NTA increasingly asks distance, not displacement, once the velocity reverses.",
			stem: r`A particle starts from the origin with velocity $4\,\mathrm{m\,s^{-1}}$ along the positive $x$-axis. Its acceleration is constant and equal to $-2\,\mathrm{m\,s^{-2}}$. The distance travelled in the first $4\,\mathrm{s}$ is`,
			choices: [
				{
					id: "A",
					text: r`$0\,\mathrm{m}$`
				},
				{
					id: "B",
					text: r`$4\,\mathrm{m}$`
				},
				{
					id: "C",
					text: r`$8\,\mathrm{m}$`
				},
				{
					id: "D",
					text: r`$16\,\mathrm{m}$`
				}
			],
			answer: "C",
			solution: r`Velocity becomes zero at $t = u/|a| = 4/2 = 2\,\mathrm{s}$.
Displacement in those $2\,\mathrm{s}$:
$$s_1 = ut+\tfrac12 at^{2} = 4(2)+\tfrac12(-2)(4) = 4\,\mathrm{m}.$$
In the next $2\,\mathrm{s}$ the particle starts from rest and moves in the negative direction:
$$|s_2| = \tfrac12(2)(2)^{2} = 4\,\mathrm{m}.$$
Distance is $4+4 = 8\,\mathrm{m}$. The net displacement is zero, which is option A — the trap. Answer: **C**.`
		},
		{
			id: "P3",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Laws of motion",
			concept: "Newton’s second law along a smooth incline",
			confidence: "Medium",
			reasoning: "Laws of motion produced about 18 questions across JEE Main 2026. A single-force incline with a required acceleration is the usual one-step application, not a multi-pulley puzzle.",
			stem: r`A block of mass $2\,\mathrm{kg}$ lies on a smooth incline of angle $30^{\circ}$. The force that must be applied up the incline so that the block accelerates up the incline at $2\,\mathrm{m\,s^{-2}}$ is ($g = 10\,\mathrm{m\,s^{-2}}$)`,
			choices: [
				{
					id: "A",
					text: r`$10\,\mathrm{N}$`
				},
				{
					id: "B",
					text: r`$12\,\mathrm{N}$`
				},
				{
					id: "C",
					text: r`$14\,\mathrm{N}$`
				},
				{
					id: "D",
					text: r`$24\,\mathrm{N}$`
				}
			],
			answer: "C",
			solution: r`Component of weight down the incline is $mg\sin 30^{\circ} = 20\times\tfrac12 = 10\,\mathrm{N}$.
With $F$ up the incline,
$$F-10 = ma = 2\times 2 = 4 \Rightarrow F = 14\,\mathrm{N}.$$
Answer: **C**.`
		},
		{
			id: "P4",
			subject: "Physics",
			section: "A",
			difficulty: "easy",
			chapter: "Work, energy and power",
			concept: "Energy stored in a spring converted to kinetic energy",
			confidence: "High",
			reasoning: "Work–energy is a stable mechanics subtopic. Spring energy to speed is short enough for an easy slot and has been repeated in modified numbers for years.",
			stem: r`A spring of force constant $200\,\mathrm{N\,m^{-1}}$ is compressed by $10\,\mathrm{cm}$ and released. A mass of $0.5\,\mathrm{kg}$ is attached to the free end and the other end of the spring is fixed. The maximum speed of the mass is`,
			choices: [
				{
					id: "A",
					text: r`$1\,\mathrm{m\,s^{-1}}$`
				},
				{
					id: "B",
					text: r`$2\,\mathrm{m\,s^{-1}}$`
				},
				{
					id: "C",
					text: r`$4\,\mathrm{m\,s^{-1}}$`
				},
				{
					id: "D",
					text: r`$10\,\mathrm{m\,s^{-1}}$`
				}
			],
			answer: "B",
			solution: r`$\tfrac12 kx^{2} = \tfrac12 mv^{2}$, so
$$v = x\sqrt{k/m} = 0.1\sqrt{200/0.5} = 0.1\sqrt{400} = 2\,\mathrm{m\,s^{-1}}.$$
Answer: **B**.`
		},
		{
			id: "P5",
			subject: "Physics",
			section: "A",
			difficulty: "difficult",
			chapter: "Rotational motion",
			concept: "Rolling without slipping; time ratio on an incline",
			confidence: "High",
			reasoning: "Rotation was stronger in January 2026 (about 1.6 questions a shift) than in April (about 1.1), but it has not dropped out. Comparing two objects via $1+I/MR^{2}$ is the standard NTA form.",
			stem: r`A thin ring and a solid sphere, of the same mass and the same radius, are released from rest at the top of a fixed rough incline. Both roll without slipping. The ratio of the time taken by the ring to the time taken by the solid sphere to reach the bottom is`,
			choices: [
				{
					id: "A",
					text: r`$\sqrt{10/7}$`
				},
				{
					id: "B",
					text: r`$\sqrt{7/10}$`
				},
				{
					id: "C",
					text: r`$7/5$`
				},
				{
					id: "D",
					text: r`$5/7$`
				}
			],
			answer: "A",
			solution: r`For rolling without slipping, $a = g\sin\theta/(1+k)$ where $k = I/MR^{2}$.
Ring: $k=1$. Solid sphere: $k=2/5$.
Time down a fixed length satisfies $t\propto 1/\sqrt{a}\propto\sqrt{1+k}$.
$$\frac{t_{\text{ring}}}{t_{\text{sphere}}} = \sqrt{\frac{2}{7/5}} = \sqrt{\frac{10}{7}}.$$
Answer: **A**.`
		},
		{
			id: "P6",
			subject: "Physics",
			section: "A",
			difficulty: "easy",
			chapter: "Gravitation",
			concept: "Change in gravitational potential energy",
			confidence: "Medium",
			reasoning: "Gravitation is no longer a two-question chapter, but one potential-energy or escape-speed item still appears often enough to keep a single easy slot. It is not safe to drop the chapter entirely.",
			stem: r`The gravitational potential energy of a body of mass $m$ on the surface of the Earth (mass $M$, radius $R$) is $-GMm/R$. The minimum energy required to move the body from the surface to a height $R$ above the surface is`,
			choices: [
				{
					id: "A",
					text: r`$GMm/R$`
				},
				{
					id: "B",
					text: r`$GMm/(2R)$`
				},
				{
					id: "C",
					text: r`$GMm/(4R)$`
				},
				{
					id: "D",
					text: r`$2GMm/R$`
				}
			],
			answer: "B",
			solution: r`At height $R$ the distance from the centre is $2R$, so
$$U = -\frac{GMm}{2R}.$$
Energy required is
$$\Delta U = -\frac{GMm}{2R}-\left(-\frac{GMm}{R}\right) = \frac{GMm}{2R}.$$
Answer: **B**.`
		},
		{
			id: "P7",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Properties of solids and liquids",
			concept: "Young’s modulus; elongation ratio",
			confidence: "High",
			reasoning: "Properties of solids and liquids was the clearest Physics riser inside 2026: about 1.7 questions a shift in January and about 2.4 in April (39 questions, 8.2% of Physics). Elasticity ratios are a favourite.",
			stem: r`Two wires of the same material have lengths in the ratio $1:2$ and radii in the ratio $2:1$. The same longitudinal force is applied to each. The ratio of the elongation of the first wire to that of the second wire is`,
			choices: [
				{
					id: "A",
					text: r`$1:2$`
				},
				{
					id: "B",
					text: r`$1:4$`
				},
				{
					id: "C",
					text: r`$1:8$`
				},
				{
					id: "D",
					text: r`$2:1$`
				}
			],
			answer: "C",
			solution: r`$\Delta L = FL/(AY)$ and $A\propto r^{2}$, with $Y$ and $F$ the same, so $\Delta L\propto L/r^{2}$.
$$\frac{\Delta L_1}{\Delta L_2} = \frac{L_1}{L_2}\cdot\left(\frac{r_2}{r_1}\right)^{2} = \frac{1}{2}\cdot\left(\frac{1}{2}\right)^{2} = \frac{1}{8}.$$
Answer: **C**.`
		},
		{
			id: "P8",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Properties of solids and liquids",
			concept: "Continuity and Bernoulli’s equation in a horizontal pipe",
			confidence: "High",
			reasoning: "A second fluids item matches the 2026 rise in this unit. Horizontal Bernoulli plus continuity is the calculation NTA actually sets; vertical manometer variants are the usual modification.",
			stem: r`Water flows through a horizontal pipe. Where the cross-section is $4\,\mathrm{cm}^{2}$ the speed is $2\,\mathrm{m\,s^{-1}}$ and the pressure is $1.0\times 10^{5}\,\mathrm{Pa}$. The pressure where the cross-section is $1\,\mathrm{cm}^{2}$ is ($\rho = 10^{3}\,\mathrm{kg\,m^{-3}}$)`,
			choices: [
				{
					id: "A",
					text: r`$0.7\times 10^{5}\,\mathrm{Pa}$`
				},
				{
					id: "B",
					text: r`$1.3\times 10^{5}\,\mathrm{Pa}$`
				},
				{
					id: "C",
					text: r`$1.0\times 10^{5}\,\mathrm{Pa}$`
				},
				{
					id: "D",
					text: r`$0.4\times 10^{5}\,\mathrm{Pa}$`
				}
			],
			answer: "A",
			solution: r`Continuity: $4\times 2 = 1\times v_2$, so $v_2 = 8\,\mathrm{m\,s^{-1}}$.
Heights are equal, so
$$P_1-P_2 = \tfrac12\rho(v_2^{2}-v_1^{2}) = 500(64-4) = 3.0\times 10^{4}\,\mathrm{Pa}.$$
$$P_2 = 1.0\times 10^{5}-0.3\times 10^{5} = 0.7\times 10^{5}\,\mathrm{Pa}.$$
Answer: **A**.`
		},
		{
			id: "P9",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Thermodynamics",
			concept: "Heat absorbed in an isobaric process for a monoatomic gas",
			confidence: "Medium",
			reasoning: "Thermodynamics held near 18 questions in 2026, about 0.9 a shift. $C_p$ versus $C_v$ is the recurring conceptual check; the numbers are kept to one step.",
			stem: r`One mole of an ideal monoatomic gas is heated from temperature $T$ to $2T$ at constant pressure. The heat absorbed by the gas is`,
			choices: [
				{
					id: "A",
					text: r`$RT$`
				},
				{
					id: "B",
					text: r`$\dfrac{3}{2}RT$`
				},
				{
					id: "C",
					text: r`$\dfrac{5}{2}RT$`
				},
				{
					id: "D",
					text: r`$\dfrac{7}{2}RT$`
				}
			],
			answer: "C",
			solution: r`At constant pressure $Q = nC_p\Delta T$. For a monoatomic gas $C_p = \tfrac52 R$, $n=1$ and $\Delta T = T$, so
$$Q = \tfrac52 RT.$$
Option B is $\Delta U$, and option A is the work done. Answer: **C**.`
		},
		{
			id: "P10",
			subject: "Physics",
			section: "A",
			difficulty: "easy",
			chapter: "Kinetic theory of gases",
			concept: "Dependence of rms speed on molar mass",
			confidence: "Medium",
			reasoning: "Kinetic theory eased from about 1.1 questions a shift in January 2026 to about 0.8 in April. One direct rms comparison is still the most plausible remnant; a heavy numerical on degrees of freedom is less likely.",
			stem: r`At the same temperature, the ratio of the rms speed of hydrogen molecules to the rms speed of oxygen molecules is`,
			choices: [
				{
					id: "A",
					text: r`$1:4$`
				},
				{
					id: "B",
					text: r`$4:1$`
				},
				{
					id: "C",
					text: r`$2:1$`
				},
				{
					id: "D",
					text: r`$1:2$`
				}
			],
			answer: "B",
			solution: r`$v_{\mathrm{rms}}=\sqrt{3RT/M}$, so at the same $T$
$$\frac{v_{\mathrm{H_2}}}{v_{\mathrm{O_2}}} = \sqrt{\frac{M_{\mathrm{O_2}}}{M_{\mathrm{H_2}}}} = \sqrt{\frac{32}{2}} = 4.$$
Answer: **B**.`
		},
		{
			id: "P11",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Oscillations and waves",
			concept: "Partition of energy in SHM",
			confidence: "High",
			reasoning: "Oscillations and waves produced 24 questions in 2026 (about 1.3 a shift) and did not swing between sessions. Energy at a stated fraction of amplitude is the usual SHM item.",
			stem: r`The total energy of a particle executing simple harmonic motion is $4\,\mathrm{J}$. Its kinetic energy at a displacement equal to half the amplitude is`,
			choices: [
				{
					id: "A",
					text: r`$1\,\mathrm{J}$`
				},
				{
					id: "B",
					text: r`$2\,\mathrm{J}$`
				},
				{
					id: "C",
					text: r`$3\,\mathrm{J}$`
				},
				{
					id: "D",
					text: r`$4\,\mathrm{J}$`
				}
			],
			answer: "C",
			solution: r`Potential energy is $\tfrac12 k x^{2}$ and total energy is $\tfrac12 kA^{2}$.
At $x = A/2$,
$$U = \tfrac14 E = 1\,\mathrm{J},\qquad K = E-U = 3\,\mathrm{J}.$$
Answer: **C**.`
		},
		{
			id: "P12",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Oscillations and waves",
			concept: "Harmonics of a string fixed at both ends",
			confidence: "High",
			reasoning: "The same unit comfortably supports a second question. Standing waves on a string, rather than a long Doppler chain, match the 2024–26 preference for one clean formula.",
			stem: r`A string of length $60\,\mathrm{cm}$ is fixed at both ends. Waves travel on the string at $120\,\mathrm{m\,s^{-1}}$. The frequency of the second harmonic is`,
			choices: [
				{
					id: "A",
					text: r`$100\,\mathrm{Hz}$`
				},
				{
					id: "B",
					text: r`$200\,\mathrm{Hz}$`
				},
				{
					id: "C",
					text: r`$400\,\mathrm{Hz}$`
				},
				{
					id: "D",
					text: r`$50\,\mathrm{Hz}$`
				}
			],
			answer: "B",
			solution: r`Fundamental: $f_1 = v/(2L) = 120/(2\times 0.60) = 100\,\mathrm{Hz}$.
Second harmonic: $f_2 = 2f_1 = 200\,\mathrm{Hz}$.
Answer: **B**.`
		},
		{
			id: "P13",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Electrostatics",
			concept: "Point of zero electric potential for opposite charges",
			confidence: "High",
			reasoning: "Electrostatics was a stable core in 2026 (about 2.2 questions a shift in January and 1.9 in April; 8.2% of the year’s Physics). Zero potential, not zero field, is the distinction NTA likes to test.",
			stem: r`Charges $+2\,\mu\mathrm{C}$ and $-8\,\mu\mathrm{C}$ are placed $30\,\mathrm{cm}$ apart in vacuum. The point on the line segment joining them at which the electric potential is zero lies`,
			choices: [
				{
					id: "A",
					text: r`$6\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$`
				},
				{
					id: "B",
					text: r`$10\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$`
				},
				{
					id: "C",
					text: r`$15\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$`
				},
				{
					id: "D",
					text: r`$24\,\mathrm{cm}$ from $+2\,\mu\mathrm{C}$`
				}
			],
			answer: "A",
			solution: r`Between the charges, with $x$ measured from $+2\,\mu\mathrm{C}$,
$$\frac{2}{x} = \frac{8}{0.30-x}.$$
$$2(0.30-x) = 8x \Rightarrow 0.60 = 10x \Rightarrow x = 0.06\,\mathrm{m} = 6\,\mathrm{cm}.$$
(The potential is also zero outside, on the side of the smaller charge, but that point is not on the segment joining them.) Answer: **A**.`
		},
		{
			id: "P14",
			subject: "Physics",
			section: "A",
			difficulty: "difficult",
			chapter: "Optics",
			concept: "Intensity in Young’s experiment for a given path difference",
			confidence: "High",
			reasoning: "Optics was the heaviest Physics unit of 2024–26 (Edurack: 10.1% of Physics; 2026 shift averages near 3 questions, 56 questions in the year). Wave optics is inside almost every such paper. A path-difference intensity item is the realistic difficult variant.",
			stem: r`In Young’s double-slit experiment, the intensity of light reaching the screen from each slit alone is $I_0$. The intensity at a point where the path difference is $\lambda/6$ is`,
			choices: [
				{
					id: "A",
					text: r`$I_0$`
				},
				{
					id: "B",
					text: r`$2I_0$`
				},
				{
					id: "C",
					text: r`$3I_0$`
				},
				{
					id: "D",
					text: r`$4I_0$`
				}
			],
			answer: "C",
			solution: r`Phase difference $\delta = (2\pi/\lambda)(\lambda/6) = \pi/3$.
$$I = 4I_0\cos^{2}(\delta/2) = 4I_0\cos^{2}(\pi/6) = 4I_0\left(\frac{\sqrt{3}}{2}\right)^{2} = 3I_0.$$
Answer: **C**.`
		},
		{
			id: "P15",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Current electricity",
			concept: "Equivalent resistance of a triangular network",
			confidence: "Medium",
			reasoning: "Current electricity fell inside 2026, from about 1.6 questions a shift in January to about 0.9 in April, but the five-year share is still about 6%. One network, not a long Kirchhoff drill, fits a paper that has already cooled on this chapter.",
			stem: r`Three resistors, each of resistance $6\,\Omega$, are connected to form a triangle. The equivalent resistance between any two vertices is`,
			choices: [
				{
					id: "A",
					text: r`$2\,\Omega$`
				},
				{
					id: "B",
					text: r`$3\,\Omega$`
				},
				{
					id: "C",
					text: r`$4\,\Omega$`
				},
				{
					id: "D",
					text: r`$6\,\Omega$`
				}
			],
			answer: "C",
			solution: r`Between two vertices, one resistor of $6\,\Omega$ is in parallel with the series combination of the other two ($12\,\Omega$).
$$R = \frac{6\times 12}{6+12} = 4\,\Omega.$$
Answer: **C**.`
		},
		{
			id: "P16",
			subject: "Physics",
			section: "A",
			difficulty: "difficult",
			chapter: "Magnetic effects of current and magnetism",
			concept: "Cyclotron radius at equal kinetic energy",
			confidence: "High",
			reasoning: "Magnetism rose from about 1.2 to about 1.9 questions a shift between the 2026 sessions (29 questions, 6.1%). The equal-speed radius ratio is over-practised; equal kinetic energy is the modification that still catches the $m/q$ cancellation.",
			stem: r`A proton and an alpha particle, having the same kinetic energy, enter a uniform magnetic field perpendicular to their velocities. The ratio of the radii of their circular paths (proton : alpha particle) is`,
			choices: [
				{
					id: "A",
					text: r`$1:1$`
				},
				{
					id: "B",
					text: r`$1:2$`
				},
				{
					id: "C",
					text: r`$2:1$`
				},
				{
					id: "D",
					text: r`$1:4$`
				}
			],
			answer: "A",
			solution: r`$r = mv/(qB) = \sqrt{2mK}/(qB)$.
Take $m_p = m$, $q_p = e$, $m_\alpha = 4m$, $q_\alpha = 2e$, and the same $K$.
$$r_p = \frac{\sqrt{2mK}}{eB},\qquad r_\alpha = \frac{\sqrt{8mK}}{2eB} = \frac{\sqrt{2mK}}{eB}.$$
Hence $r_p:r_\alpha = 1:1$. The familiar $1:2$ result is for equal speeds, not equal kinetic energies. Answer: **A**.`
		},
		{
			id: "P17",
			subject: "Physics",
			section: "A",
			difficulty: "difficult",
			chapter: "Electromagnetic induction and alternating currents",
			concept: "Motional emf of a rod rotating in a magnetic field",
			confidence: "High",
			reasoning: "EMI and AC together contributed 25 questions in 2026 (about 1.3 a shift). A rotating rod is the standard step beyond $Bell v$, and it is still inside the syllabus.",
			stem: r`A conducting rod of length $1\,\mathrm{m}$ rotates with constant angular speed $10\,\mathrm{rad\,s^{-1}}$ about one end, in a plane perpendicular to a uniform magnetic field of $0.2\,\mathrm{T}$. The emf induced between the ends of the rod is`,
			choices: [
				{
					id: "A",
					text: r`$0.5\,\mathrm{V}$`
				},
				{
					id: "B",
					text: r`$1\,\mathrm{V}$`
				},
				{
					id: "C",
					text: r`$2\,\mathrm{V}$`
				},
				{
					id: "D",
					text: r`$10\,\mathrm{V}$`
				}
			],
			answer: "B",
			solution: r`A point at distance $x$ from the pivot has speed $\omega x$. 
$$\mathcal{E} = \int_0^L B\omega x\,dx = \tfrac12 B\omega L^{2} = \tfrac12(0.2)(10)(1)^{2} = 1\,\mathrm{V}.$$
Answer: **B**.`
		},
		{
			id: "P18",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Electromagnetic induction and alternating currents",
			concept: "RMS current and frequency from a sinusoidal source",
			confidence: "High",
			reasoning: "The second EMI/AC slot is normally an AC definition trap: peak versus rms, and $omega$ versus $f$. Both errors showed up across 2024–26 memory-based discussions.",
			stem: r`An alternating voltage $V = 200\sin(100\pi t)$, with $V$ in volts and $t$ in seconds, is applied across a $50\,\Omega$ resistor. The rms current and the frequency of the source are`,
			choices: [
				{
					id: "A",
					text: r`$2\sqrt{2}\,\mathrm{A}$, $50\,\mathrm{Hz}$`
				},
				{
					id: "B",
					text: r`$4\,\mathrm{A}$, $50\,\mathrm{Hz}$`
				},
				{
					id: "C",
					text: r`$2\sqrt{2}\,\mathrm{A}$, $100\,\mathrm{Hz}$`
				},
				{
					id: "D",
					text: r`$4\,\mathrm{A}$, $100\,\mathrm{Hz}$`
				}
			],
			answer: "A",
			solution: r`$V_0 = 200\,\mathrm{V}$, so $V_{\mathrm{rms}} = 200/\sqrt{2} = 100\sqrt{2}\,\mathrm{V}$.
$$I_{\mathrm{rms}} = V_{\mathrm{rms}}/R = 100\sqrt{2}/50 = 2\sqrt{2}\,\mathrm{A}.$$
$$\omega = 100\pi = 2\pi f \Rightarrow f = 50\,\mathrm{Hz}.$$
Answer: **A**.`
		},
		{
			id: "P19",
			subject: "Physics",
			section: "A",
			difficulty: "easy",
			chapter: "Electronic devices",
			concept: "n-type doping and charge neutrality",
			confidence: "High",
			reasoning: "Electronic devices accounted for 20 questions in 2026 (about 4.2% of Physics), close to one a shift. The neutrality of a doped specimen is the concept students miss after memorising ‘pentavalent means n-type’.",
			stem: r`A small amount of arsenic, a pentavalent impurity, is added to a crystal of pure silicon. Which statement is correct?`,
			choices: [
				{
					id: "A",
					text: "The crystal becomes p-type."
				},
				{
					id: "B",
					text: "The crystal becomes n-type and remains electrically neutral."
				},
				{
					id: "C",
					text: "The crystal becomes n-type and acquires a net negative charge."
				},
				{
					id: "D",
					text: "Holes become the majority carriers."
				}
			],
			answer: "B",
			solution: r`Arsenic donates one extra electron per atom, so electrons are the majority carriers and the specimen is n-type.
Each arsenic atom that enters the lattice is itself neutral. No net charge is added to the crystal. Answer: **B**.`
		},
		{
			id: "P20",
			subject: "Physics",
			section: "A",
			difficulty: "moderate",
			chapter: "Optics",
			concept: "Image location for a concave mirror",
			confidence: "High",
			reasoning: "Ray optics shares the optics quota with wave optics. A single mirror calculation with a sign-convention trap (real image in front, not behind) is typical of the moderate band.",
			stem: r`An object is placed $15\,\mathrm{cm}$ in front of a concave mirror of focal length $10\,\mathrm{cm}$. The image is`,
			choices: [
				{
					id: "A",
					text: r`real, $30\,\mathrm{cm}$ in front of the mirror`
				},
				{
					id: "B",
					text: r`virtual, $30\,\mathrm{cm}$ behind the mirror`
				},
				{
					id: "C",
					text: r`real, $6\,\mathrm{cm}$ in front of the mirror`
				},
				{
					id: "D",
					text: r`real, $60\,\mathrm{cm}$ in front of the mirror`
				}
			],
			answer: "A",
			solution: r`Using the Cartesian convention, $u = -15\,\mathrm{cm}$ and $f = -10\,\mathrm{cm}$.
$$\frac{1}{v} = \frac{1}{f}-\frac{1}{u} = -\frac{1}{10}-\frac{1}{-15} = -\frac{1}{10}+\frac{1}{15} = -\frac{1}{30}.$$
$v = -30\,\mathrm{cm}$: the image is real and $30\,\mathrm{cm}$ in front of the mirror. Answer: **A**.`
		},
		{
			id: "P21",
			subject: "Physics",
			section: "B",
			difficulty: "moderate",
			chapter: "Electrostatics",
			concept: "Energy after charge is shared by two capacitors",
			confidence: "High",
			reasoning: "Capacitor energy is a reliable integer numerical and sits inside the electrostatics quota. NTA has used the ‘equal capacitors, energy halves’ idea many times with changed values.",
			stem: r`A $4\,\mu\mathrm{F}$ capacitor is charged to $100\,\mathrm{V}$ and then connected across an uncharged capacitor of $4\,\mu\mathrm{F}$. The final electrostatic energy stored in the combination, in millijoules, is`,
			answer: "10",
			solution: r`Initial charge $Q = CV = 4\times 10^{-6}\times 100 = 4\times 10^{-4}\,\mathrm{C}$.
After connection the equivalent capacitance is $8\,\mu\mathrm{F}$ and the voltage is $Q/C = 50\,\mathrm{V}$.
$$U = \tfrac12(8\times 10^{-6})(50)^{2} = 0.010\,\mathrm{J} = 10\,\mathrm{mJ}.$$
(The other $10\,\mathrm{mJ}$ is dissipated as heat and spark.) Answer: **10**.`
		},
		{
			id: "P22",
			subject: "Physics",
			section: "B",
			difficulty: "moderate",
			chapter: "Current electricity",
			concept: "Power when a rated coil is reconnected",
			confidence: "Medium",
			reasoning: "A rated-heater reconstruction is long enough for Section B but still one idea. It replaces a second circuit-numerical now that current electricity’s per-shift count has dipped.",
			stem: r`A heating coil is rated $1000\,\mathrm{W}$, $200\,\mathrm{V}$. It is cut into two equal parts and those parts are connected in parallel across $200\,\mathrm{V}$. The power consumed, in kilowatts, is`,
			answer: "4",
			solution: r`Original resistance $R = V^{2}/P = 200^{2}/1000 = 40\,\Omega$.
Each half has resistance $20\,\Omega$. In parallel, $R_{\mathrm{eq}} = 10\,\Omega$.
$$P = V^{2}/R_{\mathrm{eq}} = 40000/10 = 4000\,\mathrm{W} = 4\,\mathrm{kW}.$$
Answer: **4**.`
		},
		{
			id: "P23",
			subject: "Physics",
			section: "B",
			difficulty: "moderate",
			chapter: "Dual nature of matter and radiation",
			concept: "Threshold wavelength from the work function",
			confidence: "High",
			reasoning: "Dual nature held a flat 8 questions in each 2026 session. Threshold wavelength is the clean integer form; a graph-slope item is the other common form.",
			stem: r`The work function of a metal is $2.48\,\mathrm{eV}$. Its threshold wavelength, in nanometres, is ($hc = 1240\,\mathrm{eV\,nm}$)`,
			answer: "500",
			solution: r`At threshold, photon energy equals the work function.
$$\lambda_0 = \frac{hc}{\phi} = \frac{1240}{2.48} = 500\,\mathrm{nm}.$$
Answer: **500**.`
		},
		{
			id: "P24",
			subject: "Physics",
			section: "B",
			difficulty: "moderate",
			chapter: "Atoms and nuclei",
			concept: "Time for a stated fraction to decay",
			confidence: "High",
			reasoning: "Atoms and nuclei contributed 24 questions in 2026 (5.1% of Physics). A half-life fraction is the most stable numerical in the unit and is distinct from the photoelectric item.",
			stem: r`The half-life of a radioactive isotope is $12$ hours. The time, in hours, in which $87.5\%$ of a fresh sample of the isotope decays is`,
			answer: "36",
			solution: r`$87.5\%$ decay means $12.5\% = 1/8$ of the sample remains.
$$N/N_0 = (1/2)^{t/T_{1/2}} = 1/8 = (1/2)^{3}.$$
Hence $t = 3\times 12 = 36$ hours. Answer: **36**.`
		},
		{
			id: "P25",
			subject: "Physics",
			section: "B",
			difficulty: "difficult",
			chapter: "Optics",
			concept: "Angle of minimum deviation of a prism",
			confidence: "High",
			reasoning: "The third optics slot is intentionally a prism, so the predicted paper carries ray optics and wave optics together. Minimum deviation with $mu=sqrt{2}$ and $A=60^{circ}$ is a known NTA number pattern, used here with the integer answer the new Section B requires.",
			stem: r`A thin prism has refracting angle $60^{\circ}$ and refractive index $\sqrt{2}$. The angle of minimum deviation, in degrees, is`,
			answer: "30",
			solution: r`$$\mu = \frac{\sin\left(\dfrac{A+\delta_m}{2}\right)}{\sin(A/2)}.$$
$$\sqrt{2} = \frac{\sin\left(\dfrac{60^{\circ}+\delta_m}{2}\right)}{\sin 30^{\circ}} = \frac{\sin\left(\dfrac{60^{\circ}+\delta_m}{2}\right)}{1/2}.$$
$$\sin\left(\dfrac{60^{\circ}+\delta_m}{2}\right) = \frac{1}{\sqrt{2}}.$$
$$\frac{60^{\circ}+\delta_m}{2} = 45^{\circ} \Rightarrow \delta_m = 30^{\circ}.$$
Answer: **30**.`
		}
	],
	...chemistry,
	...maths
];
export { questions as n, Rich as t };
