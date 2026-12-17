import { useEffect, useMemo, useState } from "react";
import { Rich } from "@/components/Rich";
import { questions } from "@/data/questions";
import type { Subject } from "@/data/types";
import { remainingMs, scoreAttempt, useExam } from "@/lib/exam-store";

const ORDER: Subject[] = ["Physics", "Chemistry", "Mathematics"];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function format(ms: number) {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${pad(h)}:${pad(m)}:${pad(sec)}`;
}

export function ExamRoom() {
  const exam = useExam();
  const [now, setNow] = useState(() => Date.now());
  const [palette, setPalette] = useState(false);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    if (!exam.startedAt || exam.submittedAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [exam.startedAt, exam.submittedAt]);

  const left = remainingMs(exam.startedAt, now);
  useEffect(() => {
    if (exam.startedAt && !exam.submittedAt && left === 0) exam.submit();
  }, [left, exam]);

  const q = questions[exam.index] ?? questions[0];
  useEffect(() => {
    if (exam.startedAt && !exam.submittedAt) exam.visit(q.id);
  }, [q.id, exam.startedAt, exam.submittedAt]);

  const response = exam.responses[q.id] ?? { value: "", marked: false, visited: false };

  const subjectCounts = useMemo(() => {
    return ORDER.map((s) => {
      const list = questions.filter((item) => item.subject === s);
      const answered = list.filter((item) => exam.responses[item.id]?.value).length;
      return { s, answered, total: list.length };
    });
  }, [exam.responses]);

  if (!exam.startedAt) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="font-serif text-4xl text-primary">Instructions</h1>
        <ul className="mt-4 space-y-2 leading-relaxed">
          <li>The clock is three hours. It starts when you do, and it is kept on this device.</li>
          <li>Physics, then Chemistry, then Mathematics. You may move freely.</li>
          <li>Section A has one correct option. Section B wants an integer.</li>
          <li>Right answer +4. Wrong answer −1, option or integer. Blank is 0.</li>
          <li>You can mark a question and come back. Submit ends the paper.</li>
        </ul>
        <button
          type="button"
          onClick={() => exam.start()}
          className="mt-6 rounded-full bg-primary px-5 py-3 font-semibold text-primary-fg"
        >
          Start the clock
        </button>
      </section>
    );
  }

  if (exam.submittedAt) return <Results />;

  const setSubject = (s: Subject) => {
    const i = questions.findIndex((item) => item.subject === s);
    if (i >= 0) exam.setIndex(i);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-3 py-4 lg:grid-cols-[1fr_280px]">
      <section className="rounded-lg border border-line bg-surface p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {ORDER.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={`rounded-full px-3 py-2 text-sm ${
                  q.subject === s ? "bg-primary text-primary-fg" : "bg-bg text-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <p className={`font-semibold tabular-nums ${left < 10 * 60 * 1000 ? "text-bad" : "text-primary"}`}>
            {format(left)}
          </p>
        </div>
        <p className="mt-4 text-sm text-muted">
          {q.id} · Section {q.section} · {q.section === "A" ? "one correct option" : "integer answer · wrong answer is −1"}
        </p>
        <div className="mt-3 font-serif text-xl leading-relaxed">
          <Rich text={q.stem} />
        </div>
        {q.section === "A" && q.choices ? (
          <ul className="mt-4 space-y-2">
            {q.choices.map((c) => {
              const on = response.value === c.id;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => exam.setValue(q.id, c.id)}
                    className={`flex w-full items-start gap-3 rounded-lg border px-3 py-3 text-left ${
                      on ? "border-primary bg-bg" : "border-line"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                        on ? "bg-primary text-primary-fg" : "bg-bg text-ink"
                      }`}
                    >
                      {c.id}
                    </span>
                    <span className="font-serif text-lg">
                      <Rich text={c.text} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <label className="mt-5 block">
            <span className="text-sm text-muted">Integer answer</span>
            <input
              inputMode="numeric"
              value={response.value}
              onChange={(e) => {
                const v = e.target.value.replace(/[^\d-]/g, "");
                exam.setValue(q.id, v);
              }}
              className="mt-1 w-full max-w-xs rounded-lg border border-line bg-bg px-3 py-3 font-serif text-xl outline-none focus:border-primary"
            />
          </label>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" className="rounded-full border border-line px-4 py-2 text-sm" onClick={() => exam.clearValue(q.id)}>
            Clear
          </button>
          <button
            type="button"
            className={`rounded-full px-4 py-2 text-sm ${response.marked ? "bg-warn text-warn-soft" : "border border-line"}`}
            onClick={() => exam.toggleMark(q.id)}
          >
            {response.marked ? "Marked" : "Mark for review"}
          </button>
          <span className="flex-1" />
          <button
            type="button"
            className="rounded-full border border-line px-4 py-2 text-sm"
            disabled={exam.index === 0}
            onClick={() => exam.setIndex(exam.index - 1)}
          >
            Previous
          </button>
          {exam.index < questions.length - 1 ? (
            <button
              type="button"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-fg"
              onClick={() => exam.setIndex(exam.index + 1)}
            >
              Save and next
            </button>
          ) : (
            <button
              type="button"
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg"
              onClick={() => setConfirm(true)}
            >
              Submit
            </button>
          )}
        </div>
      </section>

      <aside className="hidden rounded-lg border border-line bg-surface p-4 lg:block">
        <Palette onPick={(i) => exam.setIndex(i)} current={exam.index} />
        <button
          type="button"
          className="mt-4 w-full rounded-full bg-accent py-2 text-sm font-semibold text-accent-fg"
          onClick={() => setConfirm(true)}
        >
          Submit paper
        </button>
      </aside>

      <div className="fixed inset-x-0 bottom-0 flex items-center justify-between border-t border-line bg-surface px-3 py-2 lg:hidden">
        <button type="button" className="rounded-full bg-bg px-4 py-2 text-sm" onClick={() => setPalette(true)}>
          Questions
        </button>
        <p className="text-sm text-muted">
          {subjectCounts.map((c) => `${c.s[0]} ${c.answered}/${c.total}`).join("  ")}
        </p>
        <button type="button" className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg" onClick={() => setConfirm(true)}>
          Submit
        </button>
      </div>

      {palette && (
        <div className="fixed inset-0 z-20 bg-ink/40 lg:hidden" onClick={() => setPalette(false)}>
          <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-auto rounded-t-lg bg-surface p-4" onClick={(e) => e.stopPropagation()}>
            <Palette
              onPick={(i) => {
                exam.setIndex(i);
                setPalette(false);
              }}
              current={exam.index}
            />
          </div>
        </div>
      )}

      {confirm && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-ink/40 px-4">
          <div className="w-full max-w-md rounded-lg bg-surface p-5">
            <h2 className="font-serif text-2xl text-primary">Submit this attempt?</h2>
            <p className="mt-2 text-muted">You will see the score, the key and every solution. The clock stops.</p>
            <div className="mt-4 flex gap-2">
              <button type="button" className="rounded-full border border-line px-4 py-2" onClick={() => setConfirm(false)}>
                Go back
              </button>
              <button
                type="button"
                className="rounded-full bg-accent px-4 py-2 font-semibold text-accent-fg"
                onClick={() => {
                  setConfirm(false);
                  exam.submit();
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="h-16 lg:hidden" />
    </div>
  );
}

function Palette({ onPick, current }: { onPick: (i: number) => void; current: number }) {
  const responses = useExam((s) => s.responses);
  return (
    <div className="space-y-4">
      {ORDER.map((subject) => (
        <div key={subject}>
          <p className="mb-2 text-sm font-medium text-muted">{subject}</p>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((item, i) => {
              if (item.subject !== subject) return null;
              const r = responses[item.id];
              const answered = Boolean(r?.value);
              const marked = Boolean(r?.marked);
              const visited = Boolean(r?.visited);
              let cls = "border-line bg-surface text-ink";
              if (answered && marked) cls = "border-warn bg-good text-primary-fg";
              else if (answered) cls = "border-good bg-good text-primary-fg";
              else if (marked) cls = "border-warn bg-warn text-primary-fg";
              else if (visited) cls = "border-bad bg-bad-soft text-bad";
              const here = i === current ? "ring-2 ring-primary ring-offset-2 ring-offset-surface" : "";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPick(i)}
                  className={`h-11 rounded-md border text-sm font-semibold ${cls} ${here}`}
                >
                  {item.id.slice(1)}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <ul className="space-y-1 text-xs text-muted">
        <li>Green: answered. Amber: marked. Red tint: seen, blank.</li>
      </ul>
    </div>
  );
}

function Results() {
  const exam = useExam();
  const result = scoreAttempt(exam.responses);
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-sm font-medium text-accent">Attempt closed</p>
      <h1 className="mt-2 font-serif text-4xl text-primary">{result.marks} / 300</h1>
      <p className="mt-2 text-muted">
        {result.correct} correct · {result.wrong} wrong · {result.blank} blank. Wrong answers include wrong integers.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-muted">
              <th className="py-2 pr-3 font-medium">Subject</th>
              <th className="py-2 pr-3 font-medium">Correct</th>
              <th className="py-2 pr-3 font-medium">Wrong</th>
              <th className="py-2 pr-3 font-medium">Blank</th>
              <th className="py-2 font-medium">Marks</th>
            </tr>
          </thead>
          <tbody>
            {ORDER.map((s) => {
              const b = result.bySubject[s];
              return (
                <tr key={s} className="border-b border-line">
                  <td className="py-2 pr-3">{s}</td>
                  <td className="py-2 pr-3">{b.correct}</td>
                  <td className="py-2 pr-3">{b.wrong}</td>
                  <td className="py-2 pr-3">{b.blank}</td>
                  <td className="py-2">{b.marks}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <h2 className="mt-8 font-serif text-2xl text-primary">Answer key</h2>
      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
        {questions.map((q) => {
          const got = (exam.responses[q.id]?.value ?? "").trim();
          const ok = got === q.answer;
          const tone = !got ? "text-muted" : ok ? "text-good" : "text-bad";
          return (
            <p key={q.id} className={tone}>
              <span className="font-semibold text-ink">{q.id}</span> {q.answer}
              {got && got !== q.answer ? ` · you ${got}` : ""}
            </p>
          );
        })}
      </div>
      <div className="mt-8 space-y-3">
        {questions.map((q) => (
          <details key={q.id} className="rounded-lg border border-line bg-surface p-4">
            <summary className="cursor-pointer font-semibold text-primary">
              {q.id} · {q.answer} · {q.confidence} confidence
            </summary>
            <div className="mt-3 font-serif leading-relaxed">
              <Rich text={q.stem} />
            </div>
            <div className="mt-3 leading-relaxed">
              <Rich text={q.solution} />
            </div>
            <p className="mt-3 text-sm text-muted">
              {q.chapter}. {q.concept}. {q.reasoning}
            </p>
          </details>
        ))}
      </div>
      <button type="button" className="mt-6 rounded-full border border-line px-4 py-2" onClick={() => exam.reset()}>
        Clear this attempt
      </button>
    </div>
  );
}
