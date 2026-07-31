import Link from "next/link";
import { Home, FileText, Users, BarChart3, Settings } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}
      <aside className="w-72 bg-white border-r shadow-sm">

        <div className="border-b p-6">
          <h1 className="text-3xl font-bold text-blue-600">
            🧠 TUS System
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Panel nauczyciela
          </p>
        </div>

        <nav className="mt-6 flex flex-col gap-2 px-4">

          <Link
            href="/panel"
            className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-100"
          >
            <Home size={20} />
            Dashboard
          </Link>

          <Link
            href="/panel/tests"
            className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-100"
          >
            <FileText size={20} />
            Testy
          </Link>

          <Link
            href="/panel/students"
            className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-100"
          >
            <Users size={20} />
            Uczniowie
          </Link>

          <Link
            href="/panel/results"
            className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-100"
          >
            <BarChart3 size={20} />
            Wyniki
          </Link>

          <Link
            href="/panel/settings"
            className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-100"
          >
            <Settings size={20} />
            Ustawienia
          </Link>

        </nav>

      </aside>

      {/* Main */}

      <main className="flex-1 p-10">

        {children}

      </main>

    </div>
  );
}