import { createJiti } from "jiti";
import katex from "katex";

const jiti = createJiti(import.meta.url);
const { audit, questions } = await jiti.import("/workspace/src/data/questions.ts");
const a = audit();
console.log(JSON.stringify(a, null, 2));
const fails = [];
const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
for (const q of questions) {
  const blobs = [q.stem, q.solution, ...(q.choices ?? []).map((c) => c.text)];
  for (const blob of blobs) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(blob))) {
      const src = m[1] ?? m[2];
      try {
        katex.renderToString(src, { throwOnError: true, strict: "ignore", displayMode: Boolean(m[1]) });
      } catch (e) {
        fails.push(`${q.id}: ${e.message} :: ${src.slice(0, 220)}`);
      }
    }
  }
}
console.log("katex fails", fails.length);
fails.forEach((f) => console.log(f));
if (a.problems.length || fails.length) process.exit(1);
