import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Nav } from "@/components/Nav";
import { Rich } from "@/components/Rich";
import { questions } from "@/data/questions";
import type { Subject } from "@/data/types";
import { SUBJECTS } from "@/data/types";

export const Route = createFileRoute("/study")({ component: Study });

function Study() {
  const [subject, setSubject] = useState<Subject | "All">("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = useMemo(
    () => (subject === "All" ? questions : questions.filter((q) => q.subject === subject)),
    [subject],
  );

  return (
    <div className="min-h-screen">
      <Nav />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm font-medium text-accent">Parts 2–7 · paper, key, solutions, confidence</p>
        <h1 className="mt-2 font-serif text-4xl text-primary">The predicted paper</h1>
        <p className="mt-3 leading-relaxed text-muted">
          Section A is single-correct. Section B is an integer. Solutions and the reason the slot was
          predicted sit under each question. Nothing here is labelled easy or hard on purpose; the tag is
          only in the footer of the solution.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {(["All", ...SUBJECTS] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={`rounded-full px-4 py-2 text-sm ${
                subject === s ? "bg-primary text-primary-fg" : "border border-line bg-surface text-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <ol className="mt-8 space-y-4">
          {list.map((q) => {
            const open = openId === q.id;
            return (
              <li key={q.id} className="rounded-lg border border-line bg-surface p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-semibold text-primary">
                    {q.id}
                    <span className="ml-2 text-sm font-normal text-muted">
                      Section {q.section} · {q.subject}
                    </span>
                  </p>
                  <p className="text-sm text-muted">{q.chapter}</p>
                </div>
                <div className="mt-3 font-serif text-lg leading-relaxed">
                  <Rich text={q.stem} />
                </div>
                {q.choices && (
                  <ul className="mt-3 space-y-1">
                    {q.choices.map((c) => (
                      <li key={c.id} className="flex gap-2">
                        <span className="font-semibold text-primary">({c.id})</span>
                        <Rich text={c.text} />
                      </li>
                    ))}
                  </ul>
                )}
                <button
                  type="button"
                  className="mt-4 text-sm font-semibold text-accent"
                  onClick={() => setOpenId(open ? null : q.id)}
                >
                  {open ? "Hide solution" : "Answer, solution and why this slot"}
                </button>
                {open && (
                  <div className="mt-4 border-t border-line pt-4">
                    <p className="font-semibold text-good">
                      Answer: {q.section === "A" ? `(${q.answer})` : q.answer}
                    </p>
                    <div className="mt-2 leading-relaxed">
                      <Rich text={q.solution} />
                    </div>
                    <dl className="mt-4 grid gap-2 text-sm text-muted sm:grid-cols-2">
                      <div>
                        <dt className="font-medium text-ink">Concept</dt>
                        <dd>{q.concept}</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-ink">Confidence</dt>
                        <dd>{q.confidence}</dd>
                      </div>
                    </dl>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{q.reasoning}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </main>
    </div>
  );
}
