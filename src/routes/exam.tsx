import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ExamRoom } from "@/components/ExamRoom";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/exam")({ component: ExamPage });

function ExamPage() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="min-h-screen pb-4">
      <Nav />
      {ready ? <ExamRoom /> : <p className="px-4 py-8 text-muted">Opening the desk…</p>}
    </div>
  );
}
