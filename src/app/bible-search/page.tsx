"use client";
import { useEffect, useMemo, useState, useRef } from "react";

type RelatedVerse = { ref: string; text: string; translation: string };
type CrossRef = { from: string; to: string; note: string };

type BibleSearchResult = {
  query: string;
  language: string;
  definitions?: string[];
  related_verses?: RelatedVerse[];
  cross_references?: CrossRef[];
  topics?: string[];
  summary?: string;
  notes?: string[];
  raw?: string;
};

const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "Hindi",
  "Tamil",
  "Telugu",
  "Urdu",
  "Arabic",
];

export default function BibleSearchPage() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<string>("English");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BibleSearchResult | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("bibleSearchLanguage");
      if (savedLang) setLanguage(savedLang);
      const lastQuery = localStorage.getItem("bibleSearchLastQuery");
      if (lastQuery) setQuery(lastQuery);
      const h = JSON.parse(localStorage.getItem("bibleSearchHistory") || "[]");
      if (Array.isArray(h)) setHistory(h.slice(0, 10));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("bibleSearchLanguage", language);
    } catch {}
  }, [language]);

  const addToHistory = (q: string) => {
    try {
      const prev = JSON.parse(localStorage.getItem("bibleSearchHistory") || "[]");
      const next = [q, ...prev.filter((x: string) => x !== q)].slice(0, 10);
      localStorage.setItem("bibleSearchHistory", JSON.stringify(next));
      setHistory(next);
    } catch {}
  };

  const clearHistory = () => {
    try {
      localStorage.removeItem("bibleSearchHistory");
      setHistory([]);
    } catch {}
  };

  const runSearch = async () => {
    if (!canSearch || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      // Cancel any in-flight request
      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();
      const body = { query: query.trim(), language };
      localStorage.setItem("bibleSearchLastQuery", body.query);
      const res = await fetch("/api/bible-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: abortRef.current.signal,
      });
      const data: BibleSearchResult = await res.json();
      if (!res.ok) throw new Error((data as any)?.error || "Search failed");
      setResult(data);
      addToHistory(body.query);
    } catch (e: any) {
      if (e?.name === "AbortError") {
        // Ignore aborted requests
      } else {
        setError(e?.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const copySummary = async () => {
    if (!result?.summary) return;
    try {
      await navigator.clipboard.writeText(result.summary);
      alert("Summary copied to clipboard");
    } catch {}
  };

  const exportJSON = () => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bible-search-${(result.query || "query").replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const canSearch = useMemo(() => query.trim().length > 1, [query]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10" aria-busy={loading}>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Bible Search</h1>
       
      </div>

      <div className="grid gap-2">
        <label htmlFor="bible-query" className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Search query</label>
        <div className="grid gap-4 sm:grid-cols-[1fr_200px_auto]">
          <input
            id="bible-query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") runSearch();
            }}
            placeholder="Enter Bible word or topic (e.g., grace, covenant, faith)"
            aria-label="Search query"
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          <div className="grid gap-2">
            <label htmlFor="bible-language" className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Language</label>
            <select
              id="bible-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Language"
              className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={runSearch}
            disabled={!canSearch || loading}
            aria-label="Run Bible search"
            className="inline-flex items-center justify-center rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white shadow hover:brightness-110 disabled:opacity-60"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Searching…
              </span>
            ) : (
              "Search"
            )}
          </button>
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="mt-4 flex items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {history.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setQuery(h)}
                className="rounded-full border border-zinc-300 px-3 py-1 text-xs text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {h}
              </button>
            ))}
          </div>
          <button type="button" onClick={clearHistory} className="text-xs text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200">Clear history</button>
        </div>
      )}

      {error && (
        <div aria-live="polite" className="mt-6 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Results */}
      {result && (
        <div aria-live="polite" className="mt-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Results for “{result.query}”</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Language: {result.language}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={copySummary} className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800">Copy summary</button>
              <button onClick={exportJSON} className="rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800">Export JSON</button>
            </div>
          </div>

          {result.summary && (
            <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-100">
              <h3 className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Summary</h3>
              <p className="text-sm leading-relaxed">{result.summary}</p>
            </div>
          )}

          {result.definitions && result.definitions.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Definitions</h3>
              <ul className="list-disc space-y-1 pl-6 text-sm text-zinc-700 dark:text-zinc-300">
                {result.definitions.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}

          {result.topics && result.topics.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Topics</h3>
              <div className="flex flex-wrap gap-2">
                {result.topics.map((t) => (
                  <span key={t} className="inline-flex items-center rounded-full border border-zinc-300 px-3 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">{t}</span>
                ))}
              </div>
            </div>
          )}

          {result.related_verses && result.related_verses.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Related Verses</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {result.related_verses.map((v, i) => (
                  <blockquote key={`${v.ref}-${i}`} className="rounded-lg border border-zinc-200 bg-white/70 p-3 text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-100">
                    <p className="text-sm">“{v.text}”</p>
                    <cite className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">— {v.ref} ({v.translation})</cite>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {result.cross_references && result.cross_references.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Cross References</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead>
                    <tr className="text-xs text-zinc-500 dark:text-zinc-400">
                      <th className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-700">From</th>
                      <th className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-700">To</th>
                      <th className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-700">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.cross_references.map((c, i) => (
                      <tr key={i}>
                        <td className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-700">{c.from}</td>
                        <td className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-700">{c.to}</td>
                        <td className="border-b border-zinc-200 px-3 py-2 dark:border-zinc-700">{c.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {result.notes && result.notes.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Notes</h3>
              <ul className="list-disc space-y-1 pl-6 text-sm text-zinc-700 dark:text-zinc-300">
                {result.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          {result.raw && (
            <details className="rounded-md border border-zinc-200 bg-white/60 p-3 text-sm dark:border-zinc-700 dark:bg-zinc-900/60">
              <summary className="cursor-pointer text-zinc-700 dark:text-zinc-300">Raw response (unparsed)</summary>
              <pre className="mt-2 overflow-x-auto rounded bg-zinc-100 p-2 text-xs dark:bg-zinc-800 dark:text-zinc-100">{result.raw}</pre>
            </details>
          )}
        </div>
      )}
    </main>
  );
}