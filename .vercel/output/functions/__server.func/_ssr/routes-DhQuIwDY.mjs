import { Gt as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Nav } from "./Nav-C9hvXn9I.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DhQuIwDY.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-6xl px-4 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium tracking-wide text-accent",
					children: "JEE Main 2027 · Paper 1 · one predicted shift"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight text-primary sm:text-5xl",
					children: "A paper built from the last eight years, not from a template."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-lg leading-relaxed text-muted",
					children: "Seventy-five compulsory questions. Twenty multiple-choice and five integers in each subject. Correct answers score +4. Every wrong answer, including a wrong integer, scores −1. The syllabus is the unchanged 2027 list."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/exam",
							className: "rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-fg",
							children: "Sit the paper · 3 hours"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/study",
							className: "rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink",
							children: "Read questions and solutions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/research",
							className: "rounded-full px-5 py-3 text-sm font-semibold text-primary",
							children: "See the evidence"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-12 grid gap-4 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							kicker: "Physics",
							title: "Optics still leads",
							body: "Three optics items, two from solids and liquids, and a modern-physics pair. Current electricity is kept to two questions because it cooled in April 2026."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							kicker: "Chemistry",
							title: "Nine, nine and seven",
							body: "Physical and organic each take nine. Inorganic takes seven, with coordination compounds still on top and one statement item on the phosphorus oxoacids."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							kicker: "Mathematics",
							title: "Coordinate geometry is the spine",
							body: "Four coordinate questions, then calculus, matrices and a Class 11 algebra block. Two integers are reported as p+q, the form Section B has settled into."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10 rounded-lg border border-line bg-surface p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl text-primary",
						children: "What this is not"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-2 text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "It is not a claim that these 75 questions will appear verbatim." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "It is not a recount of official PDFs by hand. Chapter shares come from published tallies, named on the evidence page." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "It does not include deleted topics: communication systems, polymers, s-block, hydrogen, environmental chemistry, mathematical reasoning, or heights and distances." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A single shift cannot copy the multi-year average. Slots marked Medium or Low on the solution pages are forecasts, not frequencies." })
						]
					})]
				})
			]
		})]
	});
}
function Card({ kicker, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-lg border border-line bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-accent",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-serif text-xl text-primary",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 leading-relaxed text-muted",
				children: body
			})
		]
	});
}
export { Home as component };
