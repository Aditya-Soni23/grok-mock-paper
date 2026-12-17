import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-sm font-medium tracking-wide text-accent">JEE Main 2027 · Paper 1 · one predicted shift</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight text-primary sm:text-5xl">
          A paper built from the last eight years, not from a template.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Seventy-five compulsory questions. Twenty multiple-choice and five integers in each subject. Correct
          answers score +4. Every wrong answer, including a wrong integer, scores −1. The syllabus is the
          unchanged 2027 list.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/exam"
            className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-fg"
          >
            Sit the paper · 3 hours
          </Link>
          <Link
            to="/study"
            className="rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink"
          >
            Read questions and solutions
          </Link>
          <Link to="/research" className="rounded-full px-5 py-3 text-sm font-semibold text-primary">
            See the evidence
          </Link>
        </div>

        <section className="mt-12 grid gap-4 md:grid-cols-3">
          <Card
            kicker="Physics"
            title="Optics still leads"
            body="Three optics items, two from solids and liquids, and a modern-physics pair. Current electricity is kept to two questions because it cooled in April 2026."
          />
          <Card
            kicker="Chemistry"
            title="Nine, nine and seven"
            body="Physical and organic each take nine. Inorganic takes seven, with coordination compounds still on top and one statement item on the phosphorus oxoacids."
          />
          <Card
            kicker="Mathematics"
            title="Coordinate geometry is the spine"
            body="Four coordinate questions, then calculus, matrices and a Class 11 algebra block. Two integers are reported as p+q, the form Section B has settled into."
          />
        </section>

        <section className="mt-10 rounded-lg border border-line bg-surface p-6">
          <h2 className="font-serif text-2xl text-primary">What this is not</h2>
          <ul className="mt-3 space-y-2 text-ink">
            <li>It is not a claim that these 75 questions will appear verbatim.</li>
            <li>It is not a recount of official PDFs by hand. Chapter shares come from published tallies, named on the evidence page.</li>
            <li>It does not include deleted topics: communication systems, polymers, s-block, hydrogen, environmental chemistry, mathematical reasoning, or heights and distances.</li>
            <li>A single shift cannot copy the multi-year average. Slots marked Medium or Low on the solution pages are forecasts, not frequencies.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

function Card({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-5">
      <p className="text-sm font-medium text-accent">{kicker}</p>
      <h2 className="mt-2 font-serif text-xl text-primary">{title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{body}</p>
    </article>
  );
}
