import { create } from "zustand";
import { persist } from "zustand/middleware";
import { questions } from "@/data/questions";

export type Response = {
  value: string;
  marked: boolean;
  visited: boolean;
};

type ExamState = {
  responses: Record<string, Response>;
  startedAt: number | null;
  submittedAt: number | null;
  index: number;
  start: () => void;
  reset: () => void;
  setIndex: (index: number) => void;
  visit: (id: string) => void;
  setValue: (id: string, value: string) => void;
  toggleMark: (id: string) => void;
  clearValue: (id: string) => void;
  submit: () => void;
};

const empty = (): Record<string, Response> =>
  Object.fromEntries(questions.map((q) => [q.id, { value: "", marked: false, visited: false }]));

const DURATION_MS = 3 * 60 * 60 * 1000;

export const useExam = create<ExamState>()(
  persist(
    (set) => ({
      responses: empty(),
      startedAt: null,
      submittedAt: null,
      index: 0,
      start: () =>
        set({
          responses: empty(),
          startedAt: Date.now(),
          submittedAt: null,
          index: 0,
        }),
      reset: () =>
        set({
          responses: empty(),
          startedAt: null,
          submittedAt: null,
          index: 0,
        }),
      setIndex: (index) => set({ index }),
      visit: (id) =>
        set((s) => ({
          responses: {
            ...s.responses,
            [id]: { ...(s.responses[id] ?? { value: "", marked: false, visited: false }), visited: true },
          },
        })),
      setValue: (id, value) =>
        set((s) => ({
          responses: {
            ...s.responses,
            [id]: { ...(s.responses[id] ?? { value: "", marked: false, visited: true }), value, visited: true },
          },
        })),
      toggleMark: (id) =>
        set((s) => {
          const cur = s.responses[id] ?? { value: "", marked: false, visited: true };
          return {
            responses: { ...s.responses, [id]: { ...cur, marked: !cur.marked, visited: true } },
          };
        }),
      clearValue: (id) =>
        set((s) => ({
          responses: {
            ...s.responses,
            [id]: { ...(s.responses[id] ?? { value: "", marked: false, visited: true }), value: "", visited: true },
          },
        })),
      submit: () => set({ submittedAt: Date.now() }),
    }),
    { name: "paper-2027-attempt" },
  ),
);

export function remainingMs(startedAt: number | null, now: number) {
  if (!startedAt) return DURATION_MS;
  return Math.max(0, startedAt + DURATION_MS - now);
}

export function scoreAttempt(responses: Record<string, Response>) {
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  let marks = 0;
  const bySubject: Record<string, { correct: number; wrong: number; blank: number; marks: number }> = {
    Physics: { correct: 0, wrong: 0, blank: 0, marks: 0 },
    Chemistry: { correct: 0, wrong: 0, blank: 0, marks: 0 },
    Mathematics: { correct: 0, wrong: 0, blank: 0, marks: 0 },
  };
  for (const q of questions) {
    const value = (responses[q.id]?.value ?? "").trim();
    const bucket = bySubject[q.subject];
    if (!value) {
      blank += 1;
      bucket.blank += 1;
      continue;
    }
    if (value === q.answer) {
      correct += 1;
      marks += 4;
      bucket.correct += 1;
      bucket.marks += 4;
    } else {
      wrong += 1;
      marks -= 1;
      bucket.wrong += 1;
      bucket.marks -= 1;
    }
  }
  return { correct, wrong, blank, marks, bySubject };
}
