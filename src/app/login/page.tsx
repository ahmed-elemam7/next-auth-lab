"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/actions/login";

const initialState = {
  success: false,
  message: "",
};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_50%)] px-4 py-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur sm:p-10">
        <div className="space-y-3 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700">
            Welcome back
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Sign in to your account
          </h1>
          <p className="text-base text-slate-600">
            Continue to your dashboard with your email and password.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="rounded-3xl bg-slate-950 p-8 text-slate-100">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Secure auth demo
            </p>
            <p className="mt-4 text-2xl font-semibold leading-tight">
              A polished Next.js authentication experience built with Prisma and JWT cookies.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <form action={formAction} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-black">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-black outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-black">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-black outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-2xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isPending ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-600">
              New here? {" "}
              <Link href="/register" className="font-semibold text-sky-700 hover:text-sky-800">
                Create an account
              </Link>
            </p>

            {state.message && (
              <p
                className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${
                  state.success
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-rose-200 bg-rose-50 text-rose-700"
                }`}
              >
                {state.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
