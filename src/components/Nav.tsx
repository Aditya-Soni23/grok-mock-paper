import { Link, useRouterState } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Brief" },
  { to: "/research", label: "Evidence" },
  { to: "/study", label: "Paper & solutions" },
  { to: "/exam", label: "Sit the paper" },
] as const;

export function Nav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-lg font-semibold tracking-tight text-primary">Paper 2027</span>
          <span className="hidden text-sm text-muted sm:inline">JEE Main · predicted shift</span>
        </Link>
        <nav className="flex flex-wrap justify-end gap-1">
          {links.map((l) => {
            const on = path === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`rounded-full px-3 py-2 text-sm ${
                  on ? "bg-primary text-primary-fg" : "text-ink hover:bg-bg"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
