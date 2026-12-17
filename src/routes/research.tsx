import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/research")({ component: Research });

function Research() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-sm font-medium text-accent">Part 1 · Research summary</p>
        <h1 className="mt-2 font-serif text-4xl text-primary">What the papers actually did</h1>
        <p className="mt-4 leading-relaxed text-muted">
          JEE Main 2027 Paper 1 uses the pattern fixed in 2025 and kept in 2026: 75 compulsory questions, 300
          marks, three hours. Each subject is 20 single-correct questions plus 5 integer questions. A wrong
          integer now costs one mark. NTA released the 2027 syllabus on 25 October 2026; independent reports
          agree it is the same 54 units as 2026. No new pattern bulletin, as of the sources below, has restored
          the old “attempt any 5 of 10” numericals.
        </p>

        <h2 className="mt-10 font-serif text-2xl text-primary">Pattern, not a guess</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-3 font-medium">Feature</th>
                <th className="py-2 pr-3 font-medium">2021–2024</th>
                <th className="py-2 font-medium">2025–2027</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line">
                <td className="py-2 pr-3">Questions shown</td>
                <td className="py-2 pr-3">90</td>
                <td className="py-2">75</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-2 pr-3">Must be attempted</td>
                <td className="py-2 pr-3">75</td>
                <td className="py-2">75, all of them</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Wrong integer</td>
                <td className="py-2 pr-3">0</td>
                <td className="py-2">−1</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="mt-10 font-serif text-2xl text-primary">2026, the year this paper is answering</h2>
        <p className="mt-3 leading-relaxed">
          Nineteen Paper 1 shifts were held: ten in January and nine in April. About 13.0 lakh candidates sat
          January and about 10.3 lakh sat April. Mathematics was the long section in 12 of the 19 shifts.
          Physics was the steadiest. Chemistry was the surprise: tough and statement-heavy in four January
          shifts, then the scoring section again in April.
        </p>
        <p className="mt-3 leading-relaxed">
          Class 11 content rose from about 46% of questions in 2025 to about 54% in 2026. The move was in
          mathematics (about 48% to 59%) and chemistry (about 43% to 58%). Physics went slightly the other
          way, from about 48% Class 11 to about 45%.
        </p>

        <h2 className="mt-10 font-serif text-2xl text-primary">Chapter weight that survived 2024–2026</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Edurack’s tally of questions still inside the present syllabus: 2,905 in physics, 2,932 in chemistry,
          3,211 in mathematics, across 2022–2026. Shares below are of that subject in 2024–2026, not of one
          shift. A shift has 25 questions, so 8% of a subject is about two questions.
        </p>
        <h3 className="mt-6 font-semibold text-ink">Physics</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Optics 10.1%. In 2026 alone, one published session count is 56 of 475 questions, about 11.8%, near three a shift in both sessions.</li>
          <li>Properties of solids and liquids 8.5%, and it rose inside 2026 from about 1.7 to 2.4 a shift.</li>
          <li>Electrostatics 8.3%, stable near two a shift.</li>
          <li>Magnetic effects 6.3%, up from about 1.2 to 1.9 a shift in 2026. Current electricity 6.2%, but down from about 1.6 to 0.9.</li>
          <li>Rotation eased from about 1.6 to 1.1. Kinetic theory eased from about 1.1 to 0.8.</li>
        </ul>
        <h3 className="mt-6 font-semibold text-ink">Chemistry</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Coordination compounds 7.8%, the largest chapter, about two a shift even after a small April dip.</li>
          <li>Oxygen compounds 7.5%, still second, but down from about 2.2 to 1.6 a shift in 2026.</li>
          <li>Electrochemistry with redox 6.8%. General organic principles jumped in the harder January papers. Hydrocarbons rose from about 1.3 to 1.9; equilibrium from about 1.1 to 1.7; biomolecules from about 0.9 to 1.4.</li>
          <li>Across 2026 the branch split was about 37% physical, 36% organic, 27% inorganic. p-Block was quieter than its reputation.</li>
        </ul>
        <h3 className="mt-6 font-semibold text-ink">Mathematics</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Coordinate geometry 13.5%, about four questions a shift in both 2026 sessions.</li>
          <li>Integral calculus 11.1%, but down from about 3.1 to 2.4 a shift. Limits and continuity 8.9% and also falling.</li>
          <li>Complex numbers with quadratics about 7%, three-dimensional geometry about 7% and rising into April, sequences about 7%, matrices rising from about 1.5 to 2.0 a shift.</li>
          <li>One coaching split of 2026 puts algebra near 39% and calculus near 31%, with calculus down on the previous year. This paper follows that tilt without starving integration.</li>
        </ul>

        <h2 className="mt-10 font-serif text-2xl text-primary">How the 25 + 25 + 25 were chosen</h2>
        <p className="mt-3 leading-relaxed">
          Each slot is a per-shift expectation, not a slice of the five-year total. Chapters that were high
          and stable (optics, coordinate geometry, coordination compounds) are filled first. Chapters that
          moved inside 2026 are moved with them: more hydrocarbons, equilibrium, biomolecules, matrices and
          three-dimensional geometry; fewer current-electricity drills. Chapters that went quiet but are
          still on the syllabus (p-block oxoacids, a functional equation in calculus) are given one
          comeback question and a Medium or Low confidence, not a quota.
        </p>
        <p className="mt-3 leading-relaxed">
          The paper does not spread one question to every unit. Gravitation, semiconductors, kinetic theory
          and electromagnetic waves are single items. Mathematical reasoning, heights and distances,
          trigonometric equations as a chapter, communication systems, polymers, s-block, hydrogen and
          environmental chemistry are absent because they are off the 2027 syllabus.
        </p>
        <p className="mt-3 leading-relaxed">
          Inside each subject the hidden mix is 5 easier questions, 14 moderate and 6 that need two steps or
          a standard trap. That is a design target for a moderate 2026-like shift (January was longer;
          April was a little kinder). The questions are not labelled by difficulty on the paper.
        </p>

        <h2 className="mt-10 font-serif text-2xl text-primary">Sources actually used</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>NTA syllabus release for JEE Main 2027, 25 October 2026, as reported by Times of India network titles, CollegeDekho, FindMyCollege and the unit list compiled by PNC Square. Syllabus unchanged from 2026; 14 + 20 + 20 units.</li>
          <li>eSaral pattern note (September 2026): 75 compulsory questions and negative marking on integers, carried forward while the 2027 information bulletin was still the 2026 rulebook. Session dates in that note differ slightly from later reports; the pattern does not.</li>
          <li>Edurack chapter shares, 2022–2026, for all three subjects.</li>
          <li>Chitti, “JEE Main 2026 Paper Analysis: Topic Trends to Use for 2027” (16 December 2026): Class 11 shares, January versus April topic movement, statement-type chemistry, shift difficulty.</li>
          <li>Indian Express and Careers360 on 2026 shift difficulty; a Careers360 community compilation of 2026 physics chapter counts (optics 56, electrostatics 39, solids and liquids 39).</li>
          <li>This desk did not re-key every official question paper from 2019 to 2026. Where two secondary counts disagree, the paper follows the one that publishes a denominator.</li>
        </ul>

        <h2 className="mt-10 font-serif text-2xl text-primary">Confidence, said plainly</h2>
        <p className="mt-3 leading-relaxed">
          High means the chapter’s rate was stable in both 2026 sessions and in the 2024–26 tally, and the
          concept is one NTA has varied rather than copied. Medium means the chapter moved recently, or the
          specific twist is a forecast. Low is reserved for a slot that could easily be swapped for a
          neighbour. No question on this paper is marked Low: the two closest calls, the phosphorus
          statement item and the functional equation, are Medium. Read them as such.
        </p>
      </main>
    </div>
  );
}
