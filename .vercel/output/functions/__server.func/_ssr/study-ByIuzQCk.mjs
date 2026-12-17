import { r as __toESM } from "../_runtime.mjs";
import { Gt as require_jsx_runtime, Kt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Nav } from "./Nav-C9hvXn9I.mjs";
import { n as questions, t as Rich } from "./questions-Bw_fJiXF.mjs";
// node_modules/.nitro/vite/services/ssr/assets/study-ByIuzQCk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SUBJECTS = [
	"Physics",
	"Chemistry",
	"Mathematics"
];
function Study() {
	const [subject, setSubject] = (0, import_react.useState)("All");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const list = (0, import_react.useMemo)(() => subject === "All" ? questions : questions.filter((q) => q.subject === subject), [subject]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl px-4 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-accent",
					children: "Parts 2–7 · paper, key, solutions, confidence"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-serif text-4xl text-primary",
					children: "The predicted paper"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 leading-relaxed text-muted",
					children: "Section A is single-correct. Section B is an integer. Solutions and the reason the slot was predicted sit under each question. Nothing here is labelled easy or hard on purpose; the tag is only in the footer of the solution."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: ["All", ...SUBJECTS].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSubject(s),
						className: `rounded-full px-4 py-2 text-sm ${subject === s ? "bg-primary text-primary-fg" : "border border-line bg-surface text-ink"}`,
						children: s
					}, s))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 space-y-4",
					children: list.map((q) => {
						const open = openId === q.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-lg border border-line bg-surface p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold text-primary",
										children: [q.id, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ml-2 text-sm font-normal text-muted",
											children: [
												"Section ",
												q.section,
												" · ",
												q.subject
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: q.chapter
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 font-serif text-lg leading-relaxed",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: q.stem })
								}),
								q.choices && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-1",
									children: q.choices.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-primary",
											children: [
												"(",
												c.id,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: c.text })]
									}, c.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-4 text-sm font-semibold text-accent",
									onClick: () => setOpenId(open ? null : q.id),
									children: open ? "Hide solution" : "Answer, solution and why this slot"
								}),
								open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 border-t border-line pt-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-good",
											children: ["Answer: ", q.section === "A" ? `(${q.answer})` : q.answer]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 leading-relaxed",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: q.solution })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
											className: "mt-4 grid gap-2 text-sm text-muted sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "font-medium text-ink",
												children: "Concept"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: q.concept })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "font-medium text-ink",
												children: "Confidence"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: q.confidence })] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm leading-relaxed text-muted",
											children: q.reasoning
										})
									]
								})
							]
						}, q.id);
					})
				})
			]
		})]
	});
}
export { Study as component };
