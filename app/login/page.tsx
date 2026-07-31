export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-blue-600">
            TUS System
          </h1>

          <p className="mt-2 text-gray-500">
            Panel nauczyciela
          </p>
        </div>

        <form className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Adres e-mail
            </label>

            <input
              type="email"
              placeholder="twoj@email.pl"
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Hasło
            </label>

            <input
              type="password"
              placeholder="********"
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />
          </div>

          <button
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Zaloguj się
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Nie masz konta?
        </p>

      </div>
    </main>
  );
}