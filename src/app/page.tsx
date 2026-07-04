import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_50%)] px-4 py-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-[2rem] border border-slate-200/70 bg-white/80 p-8 shadow-2xl shadow-slate-200/70 backdrop-blur sm:p-10">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700">
            Auth Lab
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            A modern authentication flow for Next.js and Prisma.
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Register a user, sign in securely, and land on a protected dashboard with a JWT cookie.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/register"
            className="rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            Create account
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
