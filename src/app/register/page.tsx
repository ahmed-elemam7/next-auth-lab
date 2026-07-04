"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "@/actions/register";

const initialState = {
  success: false,
  message: "",
};

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState
  );

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_50%)] px-4 py-16">
      <div className="mx-auto max-w-sm rounded-2xl border border-slate-200/70 bg-white/80 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur sm:p-8">
        <div className="mb-6 space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Create account
          </h1>
        </div>

        <form action={formAction} className="space-y-4">
          <div className="space-y-1">
                <label htmlFor="name" className="text-sm font-medium text-black">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Ada Lovelace"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-black outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  minLength={2}
                  maxLength={100}
                  pattern="[a-zA-Z\s]+"
                  title="Name should contain only letters and spaces"
                  required
                />
          </div>

          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium text-black">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-black outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                  title="Please enter a valid email address"
                  required
                />
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="text-sm font-medium text-black">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-black outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  minLength={8}
                  title="Password must be at least 8 characters"
                  required
                />
          </div>

      <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-600">
          Already have an account? {" "}
          <Link href="/login" className="font-semibold text-emerald-700 hover:text-emerald-800">
            Sign in instead
          </Link>
        </p>

        {state.message && (
          <p
            className={`mt-4 rounded-lg border px-4 py-2 text-sm ${
              state.success
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {state.message}
          </p>
        )}
      </div>
    </main>
  );
}