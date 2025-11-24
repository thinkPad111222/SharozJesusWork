"use client";
import Link from "next/link";
import { useState } from "react";

export default function DonatePage() {
  const [copied, setCopied] = useState<string>("");

  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {}
  };

  return (
    <main className="bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/80 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-bold tracking-tight text-[var(--color-accent)]">Jesus Ministries</Link>
          <nav className="hidden gap-6 text-sm font-medium sm:flex">
            <Link href="/" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Home</Link>
            <Link href="/bible-search" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Bible Search</Link>
            <Link href="/donate" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Donate</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-3xl font-bold">Support Our Ministry</h1>
        <p className="mt-3 max-w-2xl text-zinc-700 dark:text-zinc-300">
          Your generosity helps us continue outreach, discipleship, and community support. Choose any option below to donate securely.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* PayPal */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-lg font-semibold">PayPal</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Donate quickly using your PayPal account.</p>
            <a
              href="https://paypal.me/YOUR_HANDLE"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
            >
              Donate with PayPal
            </a>
          </div>

          {/* Card (Stripe) */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-lg font-semibold">Credit/Debit Card</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Use your card to donate securely via Stripe.</p>
            <a
              href="#"
              aria-disabled="true"
              className="mt-4 inline-flex cursor-not-allowed items-center justify-center rounded-md bg-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100"
              title="Connect Stripe Checkout in production"
            >
              Stripe Checkout (Coming Soon)
            </a>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Note: Integrate Stripe Checkout URL here.</p>
          </div>

          {/* Bank Transfer */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-lg font-semibold">Bank Transfer</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Send donations directly to our bank account.</p>
            <ul className="mt-3 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
              <li><span className="font-medium">Account Name:</span> Jesus Ministries</li>
              <li><span className="font-medium">Account No:</span> 000123456789</li>
              <li><span className="font-medium">Bank:</span> Your Bank Name</li>
              <li><span className="font-medium">SWIFT/BIC:</span> ABCDUSXX</li>
              <li><span className="font-medium">Routing/IFSC:</span> 123456789 / ABCD0123456</li>
            </ul>
          </div>
        </div>

        {/* Crypto Options */}
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-xl font-bold">Crypto Donations</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">We currently accept Bitcoin, Ethereum, and USDT (TRC20).</p>

          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* BTC */}
            <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
              <h3 className="text-sm font-semibold">Bitcoin (BTC)</h3>
              <p className="mt-2 break-all rounded-md bg-zinc-100 px-3 py-2 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                bc1qexampleexampleexampleexampleexample
              </p>
              <button
                type="button"
                onClick={() => copy("bc1qexampleexampleexampleexampleexample", "BTC")}
                className="mt-3 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                aria-live="polite"
              >
                {copied === "BTC" ? "Copied!" : "Copy BTC Address"}
              </button>
            </div>

            {/* ETH */}
            <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
              <h3 className="text-sm font-semibold">Ethereum (ETH)</h3>
              <p className="mt-2 break-all rounded-md bg-zinc-100 px-3 py-2 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                0xExampleExampleExampleExampleExample1234
              </p>
              <button
                type="button"
                onClick={() => copy("0xExampleExampleExampleExampleExample1234", "ETH")}
                className="mt-3 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                aria-live="polite"
              >
                {copied === "ETH" ? "Copied!" : "Copy ETH Address"}
              </button>
            </div>

            {/* USDT TRC20 */}
            <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
              <h3 className="text-sm font-semibold">USDT (TRC20)</h3>
              <p className="mt-2 break-all rounded-md bg-zinc-100 px-3 py-2 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                TExampleExampleExampleExampleExample123
              </p>
              <button
                type="button"
                onClick={() => copy("TExampleExampleExampleExampleExample123", "USDT")}
                className="mt-3 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                aria-live="polite"
              >
                {copied === "USDT" ? "Copied!" : "Copy USDT Address"}
              </button>
            </div>
          </div>
          <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">Always verify network and address before sending crypto.</p>
        </div>

        <div className="mt-8">
          <Link href="/" className="inline-flex items-center justify-center rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800">
            ← Back to Home
          </Link>
        </div>
      </section>

      <footer className="border-t border-zinc-200/70 bg-white/60 px-6 py-8 text-center text-sm text-zinc-600 dark:border-zinc-800/70 dark:bg-zinc-950/60 dark:text-zinc-400">
        <p>© {new Date().getFullYear()} Jesus Ministries. All rights reserved.</p>
      </footer>
    </main>
  );
}