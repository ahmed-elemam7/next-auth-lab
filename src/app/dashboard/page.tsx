import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import { logoutAction } from "@/actions/logout";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-key";

type TokenPayload = {
  id: number;
  name: string;
  email: string;
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  try {
    const user = jwt.verify(token, JWT_SECRET) as TokenPayload;

    return (
      <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_45%)] px-4 py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-[2rem] border border-slate-200/70 bg-white/80 p-8 shadow-2xl shadow-slate-200/70 backdrop-blur sm:p-10">
          <div className="flex flex-col gap-4 rounded-3xl bg-slate-950 p-8 text-slate-100 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Welcome back, {user.name}
              </h1>
              <p className="mt-2 text-slate-300">{user.email}</p>
            </div>

            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full border border-slate-700 bg-white/10 px-4 py-2 font-medium text-white transition hover:bg-white/20"
              >
                Log out
              </button>
            </form>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                Account
              </p>
              <p className="mt-3 text-xl font-semibold text-slate-900">{user.name}</p>
              <p className="mt-2 text-slate-600">{user.email}</p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                Session
              </p>
              <p className="mt-3 text-xl font-semibold text-slate-900">
                You&apos;re signed in securely.
              </p>
              <p className="mt-2 text-slate-600">
                Your auth state is protected by a signed JWT cookie.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  } catch {
    redirect("/login");
  }
}