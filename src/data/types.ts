export type Subject = "Physics" | "Chemistry" | "Mathematics";
export type Section = "A" | "B";
export type Difficulty = "easy" | "moderate" | "difficult";
export type Confidence = "High" | "Medium" | "Low";

export type Choice = {
  id: "A" | "B" | "C" | "D";
  text: string;
};

export type Question = {
  id: string;
  subject: Subject;
  section: Section;
  stem: string;
  choices?: Choice[];
  /** "A"–"D" or an integer string */
  answer: string;
  solution: string;
  chapter: string;
  concept: string;
  confidence: Confidence;
  reasoning: string;
  difficulty: Difficulty;
};

export const SUBJECTS: Subject[] = ["Physics", "Chemistry", "Mathematics"];
