import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/actions/logout";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_50%)] px-4 py-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur sm:p-10">
        <div className="space-y-3 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-700">
            Dashboard
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Welcome back, {user.name}
          </h1>
          <p className="text-base text-slate-600">{user.email}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="rounded-3xl bg-slate-950 p-8 text-slate-100">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Your Dashboard
            </p>
            <p className="mt-4 text-2xl font-semibold leading-tight">
              You are securely signed in with JWT cookie authentication.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-700">Name</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{user.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Email</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{user.email}</p>
              </div>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-slate-800"
                >
                  Log out
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}