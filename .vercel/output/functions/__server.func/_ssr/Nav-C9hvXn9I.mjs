import { Gt as require_jsx_runtime, f as useRouterState, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/Nav-C9hvXn9I.js
var import_jsx_runtime = require_jsx_runtime();
var links = [
	{
		to: "/",
		label: "Brief"
	},
	{
		to: "/research",
		label: "Evidence"
	},
	{
		to: "/study",
		label: "Paper & solutions"
	},
	{
		to: "/exam",
		label: "Sit the paper"
	}
];
function Nav() {
	const path = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "border-b border-line bg-surface/90 backdrop-blur",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "flex items-baseline gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-serif text-lg font-semibold tracking-tight text-primary",
					children: "Paper 2027"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden text-sm text-muted sm:inline",
					children: "JEE Main · predicted shift"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex flex-wrap justify-end gap-1",
				children: links.map((l) => {
					const on = path === l.to;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: `rounded-full px-3 py-2 text-sm ${on ? "bg-primary text-primary-fg" : "text-ink hover:bg-bg"}`,
						children: l.label
					}, l.to);
				})
			})]
		})
	});
}
export { Nav as t };
