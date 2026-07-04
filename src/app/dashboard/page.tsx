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
      <div className="mx-auto max-w-sm rounded-2xl border border-slate-200/70 bg-white/80 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur sm:p-8">
        <div className="mb-6 space-y-3 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-slate-600">{user.email}</p>
        </div>

        <div className="space-y-4">
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full rounded-lg bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-slate-800"
            >
              Log out
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}