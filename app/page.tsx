"use client";

import { FormEvent, useState } from "react";
import ScorecardCard from "@/components/ScorecardCard";
import { Scorecard } from "@/lib/types";

export default function Home() {
  const [handle, setHandle] = useState("");
  const [scorecard, setScorecard] = useState<Scorecard | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setScorecard(null);
    setLoading(true);

    try {
      const response = await fetch("/api/scorecard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setScorecard(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate scorecard");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-surface">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(236,72,153,0.08)_0%,_transparent_50%)]" />

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-raised px-4 py-1.5 text-xs font-medium text-pink-400">
            <span>Powered by Gemini</span>
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            TikTok Creator Scorecard
          </h1>
          <p className="mx-auto max-w-xl text-gray-400">
            Enter a creator handle to get an AI-powered performance analysis across
            5 key TikTok Shop dimensions.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mb-12 max-w-lg rounded-2xl border border-surface-border bg-surface-raised p-6 shadow-xl shadow-black/20"
        >
          <label htmlFor="handle" className="mb-2 block text-sm font-medium text-gray-300">
            TikTok Creator Handle
          </label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                @
              </span>
              <input
                id="handle"
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="creatorhandle"
                required
                disabled={loading}
                className="w-full rounded-xl border border-surface-border bg-surface py-3 pl-8 pr-4 text-white placeholder-gray-600 outline-none transition focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20 disabled:opacity-50"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !handle.trim()}
              className="shrink-0 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 transition hover:from-pink-400 hover:to-rose-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Generating…" : "Generate Scorecard"}
            </button>
          </div>
        </form>

        {loading && (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-surface-border border-t-pink-500" />
            <p className="text-sm text-gray-400">
              Analyzing @{handle.replace(/^@/, "")}…
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="mx-auto max-w-lg rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
            {error}
          </div>
        )}

        {scorecard && !loading && (
          <section>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                Scorecard for{" "}
                <span className="text-pink-400">@{scorecard.handle}</span>
              </h2>
              <div className="flex gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-red-400" /> 1–4
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-yellow-400" /> 5–7
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-green-400" /> 8–10
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {scorecard.dimensions.map((dimension) => (
                <ScorecardCard key={dimension.name} dimension={dimension} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
