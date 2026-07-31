import DashboardLayout from "@/components/layout/DashboardLayout";

export default function PanelPage() {
  return (
    <DashboardLayout>

      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          Witaj! 👋
        </h1>

        <p className="mt-2 text-slate-500">
          Witamy w systemie TUS.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">

        <div className="rounded-2xl bg-white p-6 shadow">

          <p className="text-slate-500">
            Testy
          </p>

          <h2 className="mt-3 text-5xl font-bold">
            0
          </h2>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow">

          <p className="text-slate-500">
            Uczniowie
          </p>

          <h2 className="mt-3 text-5xl font-bold">
            0
          </h2>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow">

          <p className="text-slate-500">
            Wyniki
          </p>

          <h2 className="mt-3 text-5xl font-bold">
            0
          </h2>

        </div>

      </div>

      <div className="mt-10 rounded-2xl bg-white p-8 shadow">

        <h2 className="text-2xl font-bold">
          Ostatnia aktywność
        </h2>

        <p className="mt-4 text-slate-500">
          Brak danych.
        </p>

      </div>

    </DashboardLayout>
  );
}