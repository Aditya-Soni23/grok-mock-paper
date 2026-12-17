import { r as __toESM } from "../_runtime.mjs";
import { Gt as require_jsx_runtime, Kt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as questions, t as Rich } from "./questions-Bw_fJiXF.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as Nav } from "./Nav-C9hvXn9I.mjs";
// node_modules/.nitro/vite/services/ssr/assets/exam-BlF4xM95.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = () => Object.fromEntries(questions.map((q) => [q.id, {
	value: "",
	marked: false,
	visited: false
}]));
var DURATION_MS = 108e5;
var useExam = create()(persist((set) => ({
	responses: empty(),
	startedAt: null,
	submittedAt: null,
	index: 0,
	start: () => set({
		responses: empty(),
		startedAt: Date.now(),
		submittedAt: null,
		index: 0
	}),
	reset: () => set({
		responses: empty(),
		startedAt: null,
		submittedAt: null,
		index: 0
	}),
	setIndex: (index) => set({ index }),
	visit: (id) => set((s) => ({ responses: {
		...s.responses,
		[id]: {
			...s.responses[id] ?? {
				value: "",
				marked: false,
				visited: false
			},
			visited: true
		}
	} })),
	setValue: (id, value) => set((s) => ({ responses: {
		...s.responses,
		[id]: {
			...s.responses[id] ?? {
				value: "",
				marked: false,
				visited: true
			},
			value,
			visited: true
		}
	} })),
	toggleMark: (id) => set((s) => {
		const cur = s.responses[id] ?? {
			value: "",
			marked: false,
			visited: true
		};
		return { responses: {
			...s.responses,
			[id]: {
				...cur,
				marked: !cur.marked,
				visited: true
			}
		} };
	}),
	clearValue: (id) => set((s) => ({ responses: {
		...s.responses,
		[id]: {
			...s.responses[id] ?? {
				value: "",
				marked: false,
				visited: true
			},
			value: "",
			visited: true
		}
	} })),
	submit: () => set({ submittedAt: Date.now() })
}), { name: "paper-2027-attempt" }));
function remainingMs(startedAt, now) {
	if (!startedAt) return DURATION_MS;
	return Math.max(0, startedAt + DURATION_MS - now);
}
function scoreAttempt(responses) {
	let correct = 0;
	let wrong = 0;
	let blank = 0;
	let marks = 0;
	const bySubject = {
		Physics: {
			correct: 0,
			wrong: 0,
			blank: 0,
			marks: 0
		},
		Chemistry: {
			correct: 0,
			wrong: 0,
			blank: 0,
			marks: 0
		},
		Mathematics: {
			correct: 0,
			wrong: 0,
			blank: 0,
			marks: 0
		}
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
	return {
		correct,
		wrong,
		blank,
		marks,
		bySubject
	};
}
var ORDER = [
	"Physics",
	"Chemistry",
	"Mathematics"
];
function pad(n) {
	return n.toString().padStart(2, "0");
}
function format(ms) {
	const s = Math.ceil(ms / 1e3);
	const h = Math.floor(s / 3600);
	const m = Math.floor(s % 3600 / 60);
	const sec = s % 60;
	return `${pad(h)}:${pad(m)}:${pad(sec)}`;
}
function ExamRoom() {
	const exam = useExam();
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const [palette, setPalette] = (0, import_react.useState)(false);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!exam.startedAt || exam.submittedAt) return;
		const id = window.setInterval(() => setNow(Date.now()), 500);
		return () => window.clearInterval(id);
	}, [exam.startedAt, exam.submittedAt]);
	const left = remainingMs(exam.startedAt, now);
	(0, import_react.useEffect)(() => {
		if (exam.startedAt && !exam.submittedAt && left === 0) exam.submit();
	}, [left, exam]);
	const q = questions[exam.index] ?? questions[0];
	(0, import_react.useEffect)(() => {
		if (exam.startedAt && !exam.submittedAt) exam.visit(q.id);
	}, [
		q.id,
		exam.startedAt,
		exam.submittedAt
	]);
	const response = exam.responses[q.id] ?? {
		value: "",
		marked: false,
		visited: false
	};
	const subjectCounts = (0, import_react.useMemo)(() => {
		return ORDER.map((s) => {
			const list = questions.filter((item) => item.subject === s);
			return {
				s,
				answered: list.filter((item) => exam.responses[item.id]?.value).length,
				total: list.length
			};
		});
	}, [exam.responses]);
	if (!exam.startedAt) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-2xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-4xl text-primary",
				children: "Instructions"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-4 space-y-2 leading-relaxed",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "The clock is three hours. It starts when you do, and it is kept on this device." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Physics, then Chemistry, then Mathematics. You may move freely." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Section A has one correct option. Section B wants an integer." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Right answer +4. Wrong answer −1, option or integer. Blank is 0." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "You can mark a question and come back. Submit ends the paper." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => exam.start(),
				className: "mt-6 rounded-full bg-primary px-5 py-3 font-semibold text-primary-fg",
				children: "Start the clock"
			})
		]
	});
	if (exam.submittedAt) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Results, {});
	const setSubject = (s) => {
		const i = questions.findIndex((item) => item.subject === s);
		if (i >= 0) exam.setIndex(i);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-4 px-3 py-4 lg:grid-cols-[1fr_280px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-line bg-surface p-4 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: ORDER.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSubject(s),
								className: `rounded-full px-3 py-2 text-sm ${q.subject === s ? "bg-primary text-primary-fg" : "bg-bg text-ink"}`,
								children: s
							}, s))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `font-semibold tabular-nums ${left < 6e5 ? "text-bad" : "text-primary"}`,
							children: format(left)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-muted",
						children: [
							q.id,
							" · Section ",
							q.section,
							" · ",
							q.section === "A" ? "one correct option" : "integer answer · wrong answer is −1"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 font-serif text-xl leading-relaxed",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: q.stem })
					}),
					q.section === "A" && q.choices ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: q.choices.map((c) => {
							const on = response.value === c.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => exam.setValue(q.id, c.id),
								className: `flex w-full items-start gap-3 rounded-lg border px-3 py-3 text-left ${on ? "border-primary bg-bg" : "border-line"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${on ? "bg-primary text-primary-fg" : "bg-bg text-ink"}`,
									children: c.id
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-serif text-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: c.text })
								})]
							}) }, c.id);
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-5 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: "Integer answer"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "numeric",
							value: response.value,
							onChange: (e) => {
								const v = e.target.value.replace(/[^\d-]/g, "");
								exam.setValue(q.id, v);
							},
							className: "mt-1 w-full max-w-xs rounded-lg border border-line bg-bg px-3 py-3 font-serif text-xl outline-none focus:border-primary"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full border border-line px-4 py-2 text-sm",
								onClick: () => exam.clearValue(q.id),
								children: "Clear"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `rounded-full px-4 py-2 text-sm ${response.marked ? "bg-warn text-warn-soft" : "border border-line"}`,
								onClick: () => exam.toggleMark(q.id),
								children: response.marked ? "Marked" : "Mark for review"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full border border-line px-4 py-2 text-sm",
								disabled: exam.index === 0,
								onClick: () => exam.setIndex(exam.index - 1),
								children: "Previous"
							}),
							exam.index < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-fg",
								onClick: () => exam.setIndex(exam.index + 1),
								children: "Save and next"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg",
								onClick: () => setConfirm(true),
								children: "Submit"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden rounded-lg border border-line bg-surface p-4 lg:block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
					onPick: (i) => exam.setIndex(i),
					current: exam.index
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 w-full rounded-full bg-accent py-2 text-sm font-semibold text-accent-fg",
					onClick: () => setConfirm(true),
					children: "Submit paper"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-x-0 bottom-0 flex items-center justify-between border-t border-line bg-surface px-3 py-2 lg:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-full bg-bg px-4 py-2 text-sm",
						onClick: () => setPalette(true),
						children: "Questions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: subjectCounts.map((c) => `${c.s[0]} ${c.answered}/${c.total}`).join("  ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg",
						onClick: () => setConfirm(true),
						children: "Submit"
					})
				]
			}),
			palette && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-20 bg-ink/40 lg:hidden",
				onClick: () => setPalette(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-x-0 bottom-0 max-h-[80vh] overflow-auto rounded-t-lg bg-surface p-4",
					onClick: (e) => e.stopPropagation(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
						onPick: (i) => {
							exam.setIndex(i);
							setPalette(false);
						},
						current: exam.index
					})
				})
			}),
			confirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 grid place-items-center bg-ink/40 px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-lg bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-2xl text-primary",
							children: "Submit this attempt?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted",
							children: "You will see the score, the key and every solution. The clock stops."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full border border-line px-4 py-2",
								onClick: () => setConfirm(false),
								children: "Go back"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full bg-accent px-4 py-2 font-semibold text-accent-fg",
								onClick: () => {
									setConfirm(false);
									exam.submit();
								},
								children: "Submit"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 lg:hidden" })
		]
	});
}
function Palette({ onPick, current }) {
	const responses = useExam((s) => s.responses);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [ORDER.map((subject) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-medium text-muted",
			children: subject
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-5 gap-2",
			children: questions.map((item, i) => {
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
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onPick(i),
					className: `h-11 rounded-md border text-sm font-semibold ${cls} ${i === current ? "ring-2 ring-primary ring-offset-2 ring-offset-surface" : ""}`,
					children: item.id.slice(1)
				}, item.id);
			})
		})] }, subject)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-1 text-xs text-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Green: answered. Amber: marked. Red tint: seen, blank." })
		})]
	});
}
function Results() {
	const exam = useExam();
	const result = scoreAttempt(exam.responses);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-accent",
				children: "Attempt closed"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-2 font-serif text-4xl text-primary",
				children: [result.marks, " / 300"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-muted",
				children: [
					result.correct,
					" correct · ",
					result.wrong,
					" wrong · ",
					result.blank,
					" blank. Wrong answers include wrong integers."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Subject"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Correct"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Wrong"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Blank"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-medium",
								children: "Marks"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ORDER.map((s) => {
						const b = result.bySubject[s];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3",
									children: s
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3",
									children: b.correct
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3",
									children: b.wrong
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3",
									children: b.blank
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: b.marks
								})
							]
						}, s);
					}) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-8 font-serif text-2xl text-primary",
				children: "Answer key"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3",
				children: questions.map((q) => {
					const got = (exam.responses[q.id]?.value ?? "").trim();
					const ok = got === q.answer;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: !got ? "text-muted" : ok ? "text-good" : "text-bad",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-ink",
								children: q.id
							}),
							" ",
							q.answer,
							got && got !== q.answer ? ` · you ${got}` : ""
						]
					}, q.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 space-y-3",
				children: questions.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "rounded-lg border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "cursor-pointer font-semibold text-primary",
							children: [
								q.id,
								" · ",
								q.answer,
								" · ",
								q.confidence,
								" confidence"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 font-serif leading-relaxed",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: q.stem })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 leading-relaxed",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: q.solution })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted",
							children: [
								q.chapter,
								". ",
								q.concept,
								". ",
								q.reasoning
							]
						})
					]
				}, q.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-6 rounded-full border border-line px-4 py-2",
				onClick: () => exam.reset(),
				children: "Clear this attempt"
			})
		]
	});
}
function ExamPage() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen pb-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}), ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamRoom, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 py-8 text-muted",
			children: "Opening the desk…"
		})]
	});
}
export { ExamPage as component };
