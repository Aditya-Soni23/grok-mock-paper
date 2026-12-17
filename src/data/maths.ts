import type { Question } from "./types";

const r = String.raw;

export const maths: Question[] = [
  {
    id: "M1",
    subject: "Mathematics",
    section: "A",
    difficulty: "easy",
    chapter: "Sets, relations and functions",
    concept: "One-one and onto character of $f(x)=x^{2}$ on $\\mathbb{R}$",
    confidence: "High",
    reasoning:
      "Sets, relations and functions rose through 2024–26 and were heavy in January 2026 (about 2.1 questions a shift) before easing in April (about 1.4). One direct mapping question is the durable part of that chapter, not a large relation-counting drill.",
    stem: r`The function $f:\mathbb{R}\to\mathbb{R}$ defined by $f(x)=x^{2}$ is`,
    choices: [
      { id: "A", text: "one-one and onto" },
      { id: "B", text: "many-one and into" },
      { id: "C", text: "one-one and into" },
      { id: "D", text: "many-one and onto" },
    ],
    answer: "B",
    solution: r`$f(1)=f(-1)$, so $f$ is not one-one.
The range is $[0,\infty)$, which is a proper subset of the codomain $\mathbb{R}$, so $f$ is into, not onto.
Hence $f$ is many-one and into. Answer: **B**.`,
  },
  {
    id: "M2",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Complex numbers and quadratic equations",
    concept: "Modulus and principal argument of a quotient",
    confidence: "High",
    reasoning:
      "This combined unit held near two questions a shift in both 2026 sessions (about 1.9 then 2.1) and is 7.2% of 2024–26 mathematics. A short modulus-argument simplification is the Main version; lengthy loci are less common than they were a decade ago.",
    stem: r`If $z=\dfrac{1+i}{1-i}$, then`,
    choices: [
      { id: "A", text: r`$|z|=1$ and $\arg z=\pi/2$` },
      { id: "B", text: r`$|z|=\sqrt{2}$ and $\arg z=\pi/4$` },
      { id: "C", text: r`$|z|=1$ and $\arg z=\pi/4$` },
      { id: "D", text: r`$|z|=\sqrt{2}$ and $\arg z=\pi/2$` },
    ],
    answer: "A",
    solution: r`$$z=\frac{1+i}{1-i}\cdot\frac{1+i}{1+i}=\frac{(1+i)^{2}}{2}=\frac{1+2i-1}{2}=i.$$
Thus $|z|=1$ and the principal argument is $\pi/2$. Answer: **A**.`,
  },
  {
    id: "M3",
    subject: "Mathematics",
    section: "A",
    difficulty: "easy",
    chapter: "Complex numbers and quadratic equations",
    concept: "Sum of squares of roots from the elementary symmetric sums",
    confidence: "High",
    reasoning:
      "The same unit supports a second, easier question. Root identities are the quadratic half of a chapter whose complex half is M2. Together they match the observed two-question load.",
    stem: r`If $\alpha$ and $\beta$ are the roots of $x^{2}-5x+6=0$, then $\alpha^{2}+\beta^{2}$ equals`,
    choices: [
      { id: "A", text: "11" },
      { id: "B", text: "13" },
      { id: "C", text: "25" },
      { id: "D", text: "1" },
    ],
    answer: "B",
    solution: r`$\alpha+\beta=5$ and $\alpha\beta=6$.
$$\alpha^{2}+\beta^{2}=(\alpha+\beta)^{2}-2\alpha\beta=25-12=13.$$
Answer: **B**.`,
  },
  {
    id: "M4",
    subject: "Mathematics",
    section: "A",
    difficulty: "difficult",
    chapter: "Matrices and determinants",
    concept: "Determinant of a scalar multiple of the inverse",
    confidence: "High",
    reasoning:
      "Matrices and determinants rose from about 1.5 to about 2.0 questions a shift in April 2026. The determinant identity $\det(cA)=c^{n}\det A$, applied to an inverse, is the trap that replaced routine $2\times 2$ multiplication.",
    stem: r`Let $A$ be a $2\times 2$ matrix with $\det A=3$, and let $B=2A^{-1}$. Then $\det B$ equals`,
    choices: [
      { id: "A", text: r`$4/3$` },
      { id: "B", text: r`$2/3$` },
      { id: "C", text: "6" },
      { id: "D", text: "4" },
    ],
    answer: "A",
    solution: r`$\det(A^{-1})=1/\det A=1/3$.
For an $n\times n$ matrix, $\det(cM)=c^{n}\det M$. Here $n=2$ and $c=2$, so
$$\det B=\det(2A^{-1})=2^{2}\cdot\frac{1}{3}=\frac{4}{3}.$$
The common error is to multiply the determinant by $2$ only once. Answer: **A**.`,
  },
  {
    id: "M5",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Matrices and determinants",
    concept: "Vanishing of a determinant for a non-trivial solution",
    confidence: "High",
    reasoning:
      "The second matrix slot is a $3\times 3$ condition for a non-trivial solution. That pairing — one property, one determinant condition — matches the April 2026 increase better than two multiplication exercises.",
    stem: r`The homogeneous system
$$x+y+z=0,\qquad x+2y+3z=0,\qquad x+3y+kz=0$$
has a non-trivial solution if $k$ equals`,
    choices: [
      { id: "A", text: "3" },
      { id: "B", text: "4" },
      { id: "C", text: "5" },
      { id: "D", text: "6" },
    ],
    answer: "C",
    solution: r`A non-trivial solution exists when the coefficient determinant is zero.
$$\begin{vmatrix}1&1&1\\1&2&3\\1&3&k\end{vmatrix}
=1(2k-9)-1(k-3)+1(3-2)=2k-9-k+3+1=k-5.$$
Hence $k-5=0$, so $k=5$. Answer: **C**.`,
  },
  {
    id: "M6",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Permutations and combinations",
    concept: "Committee with a restriction, counted by complement",
    confidence: "Medium",
    reasoning:
      "Permutations and combinations sit near one question a shift (5% of 2024–26 mathematics). ‘At least one’ by complement is the form that still appears; very long word-rearrangements have become rarer in Main.",
    stem: r`A committee of $3$ persons is to be chosen from $5$ men and $4$ women so that it contains at least one woman. The number of ways of doing this is`,
    choices: [
      { id: "A", text: "60" },
      { id: "B", text: "74" },
      { id: "C", text: "84" },
      { id: "D", text: "40" },
    ],
    answer: "B",
    solution: r`Total committees: $\binom{9}{3}=84$.
Committees with no woman: $\binom{5}{3}=10$.
Committees with at least one woman: $84-10=74$. Answer: **B**.`,
  },
  {
    id: "M7",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Binomial theorem",
    concept: "Term independent of $x$ in $(x+1/x)^{10}$",
    confidence: "Medium",
    reasoning:
      "Binomial theorem remains a one-question chapter. The independent term is more characteristic of recent Main papers than a full expansion. It is Class 11 algebra, which carried about 59% of 2026 mathematics.",
    stem: r`The term independent of $x$ in the expansion of $\left(x+\dfrac{1}{x}\right)^{10}$ is`,
    choices: [
      { id: "A", text: "120" },
      { id: "B", text: "210" },
      { id: "C", text: "252" },
      { id: "D", text: "126" },
    ],
    answer: "C",
    solution: r`The general term is
$$T_{r+1}=\binom{10}{r}x^{10-r}\left(\frac{1}{x}\right)^{r}=\binom{10}{r}x^{10-2r}.$$
This is independent of $x$ when $10-2r=0$, so $r=5$.
$$\binom{10}{5}=252.$$
Answer: **C**.`,
  },
  {
    id: "M8",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Sequence and series",
    concept: "Recovering the $n$th term from the sum of $n$ terms",
    confidence: "High",
    reasoning:
      "Sequences and series were steady at about 1.8–1.9 questions a shift in 2026 and about 7% of 2024–26 mathematics. $a_n=S_n-S_{n-1}$ is the operation students skip when the sum is given as a quadratic.",
    stem: r`The sum of the first $n$ terms of a sequence is $S_n=n^{2}+n$. The $n$th term of the sequence is`,
    choices: [
      { id: "A", text: r`$n^{2}$` },
      { id: "B", text: r`$2n$` },
      { id: "C", text: r`$2n+1$` },
      { id: "D", text: r`$n$` },
    ],
    answer: "B",
    solution: r`$a_n=S_n-S_{n-1}$ for $n\ge 1$, with $S_0=0$.
$$S_{n-1}=(n-1)^{2}+(n-1)=n^{2}-2n+1+n-1=n^{2}-n.$$
$$a_n=(n^{2}+n)-(n^{2}-n)=2n.$$
Check: $S_n=\sum_{k=1}^{n}2k=2\cdot n(n+1)/2=n^{2}+n$. Answer: **B**.`,
  },
  {
    id: "M9",
    subject: "Mathematics",
    section: "A",
    difficulty: "difficult",
    chapter: "Limit, continuity and differentiability",
    concept: "Standard limit of $(\\tan x-\\sin x)/x^{3}$",
    confidence: "High",
    reasoning:
      "Limits and continuity remain a top-three mathematics block (8.9% in 2024–26) even though the share fell inside that window. A three-factor standard limit is the difficult end of what Main actually asks; $\epsilon$–$\delta$ proofs are not.",
    stem: r`$$\lim_{x\to 0}\frac{\tan x-\sin x}{x^{3}}$$ equals`,
    choices: [
      { id: "A", text: "0" },
      { id: "B", text: r`$1/2$` },
      { id: "C", text: "1" },
      { id: "D", text: r`$1/6$` },
    ],
    answer: "B",
    solution: r`$$\tan x-\sin x=\sin x\left(\frac{1}{\cos x}-1\right)=\frac{\sin x(1-\cos x)}{\cos x}.$$
$$1-\cos x=2\sin^{2}(x/2),$$
so
$$\frac{\tan x-\sin x}{x^{3}}=\frac{\sin x}{x}\cdot\frac{1}{\cos x}\cdot\frac{2\sin^{2}(x/2)}{x^{2}}
=\frac{\sin x}{x}\cdot\frac{1}{\cos x}\cdot\frac{1}{2}\left(\frac{\sin(x/2)}{x/2}\right)^{2}.$$
The limit is $1\cdot 1\cdot\tfrac12\cdot 1=\tfrac12$. Answer: **B**.`,
  },
  {
    id: "M10",
    subject: "Mathematics",
    section: "A",
    difficulty: "easy",
    chapter: "Limit, continuity and differentiability",
    concept: "Removing a removable discontinuity",
    confidence: "High",
    reasoning:
      "The second calculus-of-limits slot in a typical shift is a removable discontinuity, deliberately easier than the standard-limit question. The chapter’s two-question load is historical, not a 2026 invention.",
    stem: r`The function
$$f(x)=\begin{cases}(x^{2}-4)/(x-2), & x\neq 2,\\ k, & x=2\end{cases}$$
is continuous at $x=2$ if $k$ equals`,
    choices: [
      { id: "A", text: "0" },
      { id: "B", text: "2" },
      { id: "C", text: "4" },
      { id: "D", text: "no such $k$ exists" },
    ],
    answer: "C",
    solution: r`For $x\neq 2$, $(x^{2}-4)/(x-2)=x+2$.
$$\lim_{x\to 2}f(x)=4.$$
Continuity requires $k=4$. Answer: **C**.`,
  },
  {
    id: "M11",
    subject: "Mathematics",
    section: "A",
    difficulty: "difficult",
    chapter: "Limit, continuity and differentiability",
    concept: "Recovering a differentiable function from Cauchy's equation with a product term",
    confidence: "Medium",
    reasoning:
      "A third differentiability item would over-weight a chapter whose share is falling. This question is kept because it mixes the functional equation with differentiation, a combination Main has used when it wants one harder calculus idea without a long integral. Confidence is medium: the slot could instead be a straight application of derivatives.",
    stem: r`A differentiable function $f:\mathbb{R}\to\mathbb{R}$ satisfies
$$f(x+y)=f(x)+f(y)+2xy$$
for all real $x,y$, and $f'(0)=1$. Then $f(2)$ equals`,
    choices: [
      { id: "A", text: "2" },
      { id: "B", text: "4" },
      { id: "C", text: "6" },
      { id: "D", text: "8" },
    ],
    answer: "C",
    solution: r`Put $x=y=0$: $f(0)=2f(0)$, so $f(0)=0$.
$$f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}=\lim_{h\to 0}\frac{f(h)+2xh}{h}=f'(0)+2x=1+2x.$$
$$f(x)=x+x^{2}+C.$$
$f(0)=0$ gives $C=0$. Thus $f(2)=2+4=6$.
Check: $(x+y)^{2}+(x+y)=x^{2}+x+y^{2}+y+2xy$. Answer: **C**.`,
  },
  {
    id: "M12",
    subject: "Mathematics",
    section: "A",
    difficulty: "difficult",
    chapter: "Statistics and probability",
    concept: "Bayes’ theorem with two equally likely urns",
    confidence: "High",
    reasoning:
      "Probability is inside a block that held about 6.4% of 2024–26 mathematics. Conditional probability is the part that decides ranks; a classical ‘both red’ count is kept as the easier partner. Bayes on two urns is the difficult form Main still finishes inside three minutes.",
    stem: r`Urn A contains $3$ red balls and $2$ blue balls. Urn B contains $1$ red ball and $4$ blue balls. An urn is chosen at random and one ball is drawn from it. If the ball is red, the probability that it came from urn A is`,
    choices: [
      { id: "A", text: r`$1/2$` },
      { id: "B", text: r`$3/5$` },
      { id: "C", text: r`$3/4$` },
      { id: "D", text: r`$2/3$` },
    ],
    answer: "C",
    solution: r`$P(A)=P(B)=\tfrac12$, $P(R\mid A)=3/5$, $P(R\mid B)=1/5$.
$$P(R)=\tfrac12\cdot\tfrac35+\tfrac12\cdot\tfrac15=\tfrac{3}{10}+\tfrac{1}{10}=\tfrac{2}{5}.$$
$$P(A\mid R)=\frac{P(R\mid A)P(A)}{P(R)}=\frac{3/10}{2/5}=\frac{3}{4}.$$
Answer: **C**.`,
  },
  {
    id: "M13",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Differential equations",
    concept: "Linear first-order equation with an initial condition",
    confidence: "High",
    reasoning:
      "Differential equations rose from about 0.9 to about 1.2 questions a shift in April 2026. A linear equation with an integrating factor, evaluated through one initial condition, is the whole question Main usually sets.",
    stem: r`The solution of $\dfrac{dy}{dx}+y=e^{-x}$ satisfying $y(0)=1$ is`,
    choices: [
      { id: "A", text: r`$y=(x+1)e^{-x}$` },
      { id: "B", text: r`$y=(x-1)e^{-x}$` },
      { id: "C", text: r`$y=xe^{-x}$` },
      { id: "D", text: r`$y=(x+1)e^{x}$` },
    ],
    answer: "A",
    solution: r`The integrating factor is $e^{\int 1\,dx}=e^{x}$.
$$\frac{d}{dx}(ye^{x})=1 \Rightarrow ye^{x}=x+C.$$
$y(0)=1$ gives $C=1$. Hence $y=(x+1)e^{-x}$. Answer: **A**.`,
  },
  {
    id: "M14",
    subject: "Mathematics",
    section: "A",
    difficulty: "easy",
    chapter: "Coordinate geometry",
    concept: "Distance of the origin from a line",
    confidence: "High",
    reasoning:
      "Coordinate geometry is the largest mathematics chapter of 2024–26 (13.5%) and was about 3.8–3.9 questions a shift in both 2026 sessions. Four coordinate items are therefore the spine of the prediction: line, circle, parabola, hyperbola.",
    stem: r`The distance of the origin from the line $3x+4y-10=0$ is`,
    choices: [
      { id: "A", text: "1" },
      { id: "B", text: "2" },
      { id: "C", text: "5" },
      { id: "D", text: "10" },
    ],
    answer: "B",
    solution: r`$$\text{Distance}=\frac{|3(0)+4(0)-10|}{\sqrt{3^{2}+4^{2}}}=\frac{10}{5}=2.$$
Answer: **B**.`,
  },
  {
    id: "M15",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Coordinate geometry",
    concept: "Length of the tangent from an external point",
    confidence: "High",
    reasoning:
      "Circle geometry is the second coordinate staple. Tangent length, rather than a family of circles, is the calculation that fits the time limit.",
    stem: r`The length of the tangent from the point $(6,8)$ to the circle $x^{2}+y^{2}-4x-6y-12=0$ is`,
    choices: [
      { id: "A", text: "3" },
      { id: "B", text: "4" },
      { id: "C", text: "5" },
      { id: "D", text: r`$\sqrt{41}$` },
    ],
    answer: "B",
    solution: r`Centre $(2,3)$ and radius $\sqrt{4+9+12}=5$.
Distance from the centre to $(6,8)$:
$$\sqrt{(6-2)^{2}+(8-3)^{2}}=\sqrt{16+25}=\sqrt{41}.$$
Tangent length $=\sqrt{41-25}=4$. Option D is the distance to the centre, not the tangent. Answer: **B**.`,
  },
  {
    id: "M16",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Coordinate geometry",
    concept: "Tangent to a parabola at a point given in parametric form",
    confidence: "High",
    reasoning:
      "A parabola tangent is the third coordinate question and the one most often missed because the point must be matched to the parameter before the formula is used.",
    stem: r`The equation of the tangent to the parabola $y^{2}=16x$ at the point $(4,8)$ is`,
    choices: [
      { id: "A", text: r`$y=x+4$` },
      { id: "B", text: r`$y=x+8$` },
      { id: "C", text: r`$y=2x+4$` },
      { id: "D", text: r`$x+y=4$` },
    ],
    answer: "A",
    solution: r`Here $4a=16$, so $a=4$. The point $(at^{2},2at)=(4t^{2},8t)$ equals $(4,8)$ when $t=1$.
The tangent at $t$ is $ty=x+at^{2}$, so
$$y=x+4.$$
Answer: **A**.`,
  },
  {
    id: "M17",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Coordinate geometry",
    concept: "Eccentricity of a horizontal hyperbola",
    confidence: "High",
    reasoning:
      "The fourth coordinate slot is a conic parameter. Hyperbola eccentricity is slightly less drilled than the ellipse $e=\sqrt{1-b^{2}/a^{2}}$, which makes it the better prediction inside an already heavy chapter: same idea, the sign inside the square root changed.",
    stem: r`The eccentricity of the hyperbola $\dfrac{x^{2}}{16}-\dfrac{y^{2}}{9}=1$ is`,
    choices: [
      { id: "A", text: r`$5/3$` },
      { id: "B", text: r`$5/4$` },
      { id: "C", text: r`$4/5$` },
      { id: "D", text: r`$3/4$` },
    ],
    answer: "B",
    solution: r`$a^{2}=16$, $b^{2}=9$.
$$e=\sqrt{1+\frac{b^{2}}{a^{2}}}=\sqrt{1+\frac{9}{16}}=\sqrt{\frac{25}{16}}=\frac{5}{4}.$$
Option C would be the eccentricity of the ellipse $x^{2}/25+y^{2}/16=1$ misread as this curve. Answer: **B**.`,
  },
  {
    id: "M18",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Three-dimensional geometry",
    concept: "Direction cosines of a line through two points",
    confidence: "High",
    reasoning:
      "Three-dimensional geometry rose from about 1.3 to about 1.8 questions a shift in April 2026, after a weak 2025. Direction cosines are the entry question; a second, harder 3D idea is reserved for the area numerical’s coordinate partner and the vector volume.",
    stem: r`The direction cosines of the line joining $(1,2,3)$ and $(3,6,7)$ are`,
    choices: [
      { id: "A", text: r`$\dfrac{1}{3},\dfrac{2}{3},\dfrac{2}{3}$` },
      { id: "B", text: r`$\dfrac{1}{2},\dfrac{1}{2},\dfrac{1}{2}$` },
      { id: "C", text: r`$\dfrac{2}{3},\dfrac{2}{3},\dfrac{1}{3}$` },
      { id: "D", text: r`$\dfrac{1}{\sqrt{3}},\dfrac{1}{\sqrt{3}},\dfrac{1}{\sqrt{3}}$` },
    ],
    answer: "A",
    solution: r`Direction ratios: $\langle 2,4,4\rangle$.
Magnitude: $\sqrt{4+16+16}=6$.
Direction cosines: $\langle 2/6,\ 4/6,\ 4/6\rangle=\langle 1/3,\ 2/3,\ 2/3\rangle$.
They satisfy $(1/3)^{2}+(2/3)^{2}+(2/3)^{2}=1$. Answer: **A**.`,
  },
  {
    id: "M19",
    subject: "Mathematics",
    section: "A",
    difficulty: "moderate",
    chapter: "Vector algebra",
    concept: "Magnitude of a sum from the dot product",
    confidence: "Medium",
    reasoning:
      "Vector algebra eased from about 1.5 to about 1.1 questions a shift in 2026, so this paper keeps one vector question in Section A and puts the scalar triple product in Section B rather than forcing two similar dot-product items.",
    stem: r`If $|\vec a|=2$, $|\vec b|=3$ and $\vec a\cdot\vec b=3$, then $|\vec a+\vec b|$ equals`,
    choices: [
      { id: "A", text: "5" },
      { id: "B", text: r`$\sqrt{13}$` },
      { id: "C", text: r`$\sqrt{19}$` },
      { id: "D", text: "7" },
    ],
    answer: "C",
    solution: r`$$|\vec a+\vec b|^{2}=|\vec a|^{2}+|\vec b|^{2}+2\vec a\cdot\vec b=4+9+6=19.$$
$$|\vec a+\vec b|=\sqrt{19}.$$
Answer: **C**.`,
  },
  {
    id: "M20",
    subject: "Mathematics",
    section: "A",
    difficulty: "easy",
    chapter: "Statistics and probability",
    concept: "Classical probability of two red balls",
    confidence: "High",
    reasoning:
      "The probability block supports a second, easier question beside Bayes. Classical selection has been in every mathematics paper of the last seven reported years.",
    stem: r`A bag contains $4$ red balls and $6$ black balls. Two balls are drawn at random. The probability that both are red is`,
    choices: [
      { id: "A", text: r`$2/15$` },
      { id: "B", text: r`$4/25$` },
      { id: "C", text: r`$2/5$` },
      { id: "D", text: r`$1/15$` },
    ],
    answer: "A",
    solution: r`$$\frac{\binom{4}{2}}{\binom{10}{2}}=\frac{6}{45}=\frac{2}{15}.$$
Answer: **A**.`,
  },
  {
    id: "M21",
    subject: "Mathematics",
    section: "B",
    difficulty: "moderate",
    chapter: "Sets, relations and functions",
    concept: "Number of surjective functions onto a two-element set",
    confidence: "Medium",
    reasoning:
      "January 2026 mathematics was about 60% Class 11, led by functions, sequences and coordinate geometry. A surjection count is the Section B form of that Class 11 weight, and it is small enough to survive negative marking.",
    stem: r`The number of surjective (onto) functions from a set of $3$ elements to a set of $2$ elements is`,
    answer: "6",
    solution: r`Total functions: $2^{3}=8$.
The two constant functions are not surjective. Every other function hits both elements.
By inclusion-exclusion,
$$2^{3}-\binom{2}{1}1^{3}=8-2=6.$$
Equivalently, choose which one of the three elements is sent alone to one output: $\binom{3}{1}=3$ choices of the singleton, and $2$ choices of which output it receives, giving $6$. Answer: **6**.`,
  },
  {
    id: "M22",
    subject: "Mathematics",
    section: "B",
    difficulty: "moderate",
    chapter: "Binomial theorem",
    concept: "A specified coefficient in $(1+2x)^{6}$",
    confidence: "Medium",
    reasoning:
      "A second binomial item would be too many in Section A, so the coefficient with a substituted term is the integer question. It rewards the same chapter without repeating the independent-term idea.",
    stem: r`The coefficient of $x^{3}$ in the expansion of $(1+2x)^{6}$ is`,
    answer: "160",
    solution: r`The general term is $\binom{6}{r}(2x)^{r}=\binom{6}{r}2^{r}x^{r}$.
For $r=3$,
$$\binom{6}{3}\cdot 2^{3}=20\times 8=160.$$
Answer: **160**.`,
  },
  {
    id: "M23",
    subject: "Mathematics",
    section: "B",
    difficulty: "moderate",
    chapter: "Vector algebra",
    concept: "Volume of a parallelepiped as a scalar triple product",
    confidence: "Medium",
    reasoning:
      "Vectors and 3D geometry are often fused in one integer. The scalar triple product is that fusion, and it matches the April rise in 3D better than a second pure direction-cosine question.",
    stem: r`Let $\vec a=\hat\imath+\hat\jmath$, $\vec b=\hat\jmath+\hat k$ and $\vec c=\hat k+\hat\imath$. The volume of the parallelepiped formed by $\vec a$, $\vec b$ and $\vec c$ is`,
    answer: "2",
    solution: r`$$\vec b\times\vec c=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\0&1&1\\1&0&1\end{vmatrix}=\hat\imath(1)-\hat\jmath(-1)+\hat k(-1)=\hat\imath+\hat\jmath-\hat k.$$
$$\vec a\cdot(\vec b\times\vec c)=1+1+0=2.$$
The volume is the absolute value, $2$. Answer: **2**.`,
  },
  {
    id: "M24",
    subject: "Mathematics",
    section: "B",
    difficulty: "difficult",
    chapter: "Statistics and probability",
    concept: "Probability that three specified people sit together, reported as $p+q$",
    confidence: "High",
    reasoning:
      "The $p/q$ in lowest terms, then $p+q$, is the integer format NTA has used heavily since Section B became compulsory. A ‘together’ seating restriction is long enough to be the difficult probability item and still finishes in a few lines.",
    stem: r`Five boys and three girls are seated at random in a row. The probability that the three girls sit together is $p/q$ in lowest terms. The value of $p+q$ is`,
    answer: "31",
    solution: r`Treat the three girls as one block. The block and the five boys are $6$ units, which can be arranged in $6!$ ways, and the girls inside the block in $3!$ ways.
Total arrangements: $8!$.
$$P=\frac{6!\,3!}{8!}=\frac{6}{8\times 7}=\frac{3}{28}.$$
The fraction is already in lowest terms, so $p+q=3+28=31$. Answer: **31**.`,
  },
  {
    id: "M25",
    subject: "Mathematics",
    section: "B",
    difficulty: "difficult",
    chapter: "Integral calculus",
    concept: "Area between a parabola and a sideways parabola, reported as $p+q$",
    confidence: "High",
    reasoning:
      "Integral calculus is the second-largest mathematics chapter of 2024–26 (11.1%), even after a dip from about 3.1 to 2.4 questions a shift inside 2026. Area between two standard parabolas is the multi-step integer that represents that weight without a long indefinite-integral trick.",
    stem: r`The area of the region bounded by the curves $y^{2}=4x$ and $x^{2}=4y$ is $p/q$ in lowest terms. The value of $p+q$ is`,
    answer: "19",
    solution: r`The curves meet where $x=y^{2}/4$ and $y=x^{2}/4$.
Substituting, $x=(x^{2}/4)^{2}/4=x^{4}/64$, so $x^{4}-64x=0$, hence $x(x^{3}-64)=0$.
The intersection points in the first quadrant and the origin are $(0,0)$ and $(4,4)$.
For $0\le x\le 4$ the upper curve is $y=2\sqrt{x}$ and the lower curve is $y=x^{2}/4$.
$$A=\int_{0}^{4}\left(2x^{1/2}-\frac{x^{2}}{4}\right)dx=\left[\frac{4}{3}x^{3/2}-\frac{x^{3}}{12}\right]_{0}^{4}=\frac{4}{3}\cdot 8-\frac{64}{12}=\frac{32}{3}-\frac{16}{3}=\frac{16}{3}.$$
Thus $p+q=16+3=19$. Answer: **19**.`,
  },
];
