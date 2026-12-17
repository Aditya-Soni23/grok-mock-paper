import { chemistry } from "./chemistry";
import { maths } from "./maths";
import { physics } from "./physics";
import type { Difficulty, Question, Subject } from "./types";

export const questions: Question[] = [...physics, ...chemistry, ...maths];

export function bySubject(subject: Subject) {
  return questions.filter((q) => q.subject === subject);
}

export function audit() {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const q of questions) {
    if (ids.has(q.id)) problems.push(`duplicate ${q.id}`);
    ids.add(q.id);
    if (q.section === "A") {
      if (!q.choices || q.choices.length !== 4) problems.push(`${q.id} choices`);
      if (!["A", "B", "C", "D"].includes(q.answer)) problems.push(`${q.id} mcq answer`);
    } else if (!/^-?\d+$/.test(q.answer)) {
      problems.push(`${q.id} integer answer`);
    }
  }
  const subjects: Subject[] = ["Physics", "Chemistry", "Mathematics"];
  const difficulties: Difficulty[] = ["easy", "moderate", "difficult"];
  const counts: Record<string, number> = {};
  for (const s of subjects) {
    const list = bySubject(s);
    if (list.length !== 25) problems.push(`${s} has ${list.length}`);
    if (list.filter((q) => q.section === "A").length !== 20) problems.push(`${s} section A`);
    if (list.filter((q) => q.section === "B").length !== 5) problems.push(`${s} section B`);
    for (const d of difficulties) {
      counts[`${s}:${d}`] = list.filter((q) => q.difficulty === d).length;
    }
  }
  return { total: questions.length, problems, counts };
}
