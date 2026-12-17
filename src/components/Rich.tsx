import katex from "katex";
import "katex/dist/katex.min.css";

function renderMath(src: string, display: boolean) {
  try {
    return katex.renderToString(src, {
      displayMode: display,
      throwOnError: false,
      strict: "ignore",
    });
  } catch {
    return src;
  }
}

/** Trusted paper copy only. Supports $...$ and $$...$$. */
export function Rich({ text, className = "" }: { text: string; className?: string }) {
  const parts: { html: string; kind: "text" | "math" }[] = [];
  const pattern = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      parts.push({ html: escapeHtml(text.slice(last, match.index)), kind: "text" });
    }
    const display = match[1] != null;
    const src = display ? match[1] : match[2];
    parts.push({ html: renderMath(src, display), kind: "math" });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ html: escapeHtml(text.slice(last)), kind: "text" });

  const html = parts
    .map((p) => (p.kind === "text" ? p.html.replace(/\n/g, "<br/>") : p.html))
    .join("");

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">");
}
