"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Sun } from "lucide-react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
      } else {
        window.location.href = "/dashboard";
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* ── Left Panel (Navy) ──────────────────────────────── */}
      <div className="hidden w-2/5 flex-col justify-between bg-[#0F172A] p-12 lg:flex">
        {/* Logo + tagline */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15">
              <Sun className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                Helios <span className="text-amber-400">Health</span>
              </h1>
            </div>
          </div>

          <p className="mt-8 text-2xl font-semibold leading-snug text-white">
            Healthcare Operations,
            <br />
            <span className="text-amber-400">Illuminated.</span>
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
              <span className="text-sm leading-relaxed text-slate-300">
                Streamline provider credentialing with automated primary source
                verification and real-time status tracking.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
              <span className="text-sm leading-relaxed text-slate-300">
                Maintain continuous compliance with automated monitoring,
                alerts, and audit-ready reporting across all departments.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
              <span className="text-sm leading-relaxed text-slate-300">
                Optimize workforce scheduling and utilization with intelligent
                analytics and predictive insights.
              </span>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Helios Health. All rights reserved.
        </p>
      </div>

      {/* ── Right Panel (White) ────────────────────────────── */}
      <div className="flex w-full flex-1 items-center justify-center px-6 py-12 lg:w-3/5">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A]">
              <Sun className="h-5 w-5 text-amber-400" />
            </div>
            <h1 className="text-lg font-bold text-[#0F172A]">
              Helios <span className="text-amber-500">Health</span>
            </h1>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Welcome back. Enter your credentials to continue.
          </p>

          {/* Error message */}
          {error && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <svg
                  className="h-5 w-5 animate-spin text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Footer link */}
          <p className="mt-8 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <a
              href="/request-demo"
              className="font-medium text-amber-600 hover:text-amber-500"
            >
              Request a demo
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
