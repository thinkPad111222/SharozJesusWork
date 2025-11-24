"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const bibleVerses = [
  {
    ref: "John 3:16",
    text:
      "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
  },
  {
    ref: "Psalm 23:1",
    text: "The Lord is my shepherd; I shall not want.",
  },
  {
    ref: "Philippians 4:13",
    text: "I can do all things through Christ who strengthens me.",
  },
  {
    ref: "Isaiah 41:10",
    text:
      "Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you.",
  },
  {
    ref: "Proverbs 3:5-6",
    text:
      "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
  },
];


function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    try {
      const t = localStorage.getItem("theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initial = (t as "light" | "dark" | null) ?? (prefersDark ? "dark" : "light");
      setTheme(initial === "dark" ? "dark" : "light");
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
      document.documentElement.classList.toggle("dark", theme === "dark");
    } catch {}
  }, [theme]);

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="inline-flex items-center gap-2 rounded-full border border-zinc-300/50 bg-white/60 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur hover:bg-white dark:border-white/20 dark:bg-zinc-900/60 dark:hover:bg-zinc-800"
    >
      <span className="relative inline-block size-4">
        {/* Sun/Moon icon */}
        <span className="absolute inset-0 grid place-items-center">
          <svg className="size-4 text-zinc-800 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
          </svg>
          <svg className="size-4 hidden text-zinc-100 dark:block" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
          </svg>
        </span>
      </span>
      <span className="text-zinc-800 dark:text-zinc-100">{theme === "dark" ? "Dark" : "Light"} mode</span>
    </button>
  );
}

function SocialBar() {
  const socials = [
    { name: "WhatsApp", href: "https://wa.me/YOUR_NUMBER", color: "text-green-500" },
    { name: "Telegram", href: "https://t.me/YOUR_USERNAME", color: "text-sky-500" },
    { name: "Discord", href: "https://discord.gg/YOUR_INVITE", color: "text-indigo-400" },
    { name: "Facebook", href: "https://m.me/YOUR_PAGE", color: "text-blue-600" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      {socials.map((s) => (
        <a
          key={s.name}
          className="group inline-flex items-center gap-2 rounded-full border border-zinc-300/60 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-zinc-800"
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg className={`size-4 ${s.color}`} viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="10" />
          </svg>
          <span>{s.name}</span>
        </a>
      ))}
    </div>
  );
}

function SpeakVerse() {
  const [selected, setSelected] = useState(0);
  const verse = bibleVerses[selected];
  const utterance = useMemo(() => new SpeechSynthesisUtterance(verse.text), [verse.text]);

  const speak = () => {
    try {
      window.speechSynthesis.cancel();
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    } catch {}
  };

  const stop = () => {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Select verse</label>
        <select
          value={selected}
          onChange={(e) => setSelected(Number(e.target.value))}
          className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          {bibleVerses.map((v, i) => (
            <option key={v.ref} value={i}>
              {v.ref}
            </option>
          ))}
        </select>
      </div>
      <blockquote className="rounded-xl border border-zinc-200 bg-white/70 p-4 text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-100">
        <p className="text-base leading-relaxed">“{verse.text}”</p>
        <cite className="mt-2 block text-sm text-zinc-500 dark:text-zinc-400">— {verse.ref}</cite>
      </blockquote>
      <div className="flex items-center gap-3">
        <button type="button" onClick={speak} className="rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white shadow hover:brightness-110">Speak</button>
        <button type="button" onClick={stop} className="rounded-md bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700">Stop</button>
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">Tip: Select any verse and click Speak to hear it via your browser's text-to-speech.</p>
    </div>
  );
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="#home" className="text-lg font-bold tracking-tight text-[var(--color-accent)]">Jesus Ministries</Link>
          <nav className="hidden gap-6 text-sm font-medium sm:flex">
            <Link href="#home" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Home</Link>
            <Link href="#about" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">About Us</Link>
            <Link href="#gallery" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Gallery</Link>
            <Link href="#registration" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Registration</Link>
            <Link href="#contact" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Contact</Link>
            <Link href="/donate" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Donate</Link>
            <Link href="/bible-search" className="text-zinc-700 hover:text-[var(--color-accent)] dark:text-zinc-300">Bible Search</Link>
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              aria-label="Toggle menu"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="sm:hidden inline-flex items-center justify-center rounded-md border border-zinc-300 bg-white p-2 text-zinc-800 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="sm:hidden border-t border-zinc-200 bg-white px-6 py-3 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-col gap-2 text-sm">
              <Link href="#home" onClick={closeMenu} className="py-2 text-zinc-800 hover:text-[var(--color-accent)] dark:text-zinc-100">Home</Link>
              <Link href="#about" onClick={closeMenu} className="py-2 text-zinc-800 hover:text-[var(--color-accent)] dark:text-zinc-100">About Us</Link>
              <Link href="#gallery" onClick={closeMenu} className="py-2 text-zinc-800 hover:text-[var(--color-accent)] dark:text-zinc-100">Gallery</Link>
              <Link href="#registration" onClick={closeMenu} className="py-2 text-zinc-800 hover:text-[var(--color-accent)] dark:text-zinc-100">Registration</Link>
              <Link href="#contact" onClick={closeMenu} className="py-2 text-zinc-800 hover:text-[var(--color-accent)] dark:text-zinc-100">Contact</Link>
              <Link href="/donate" onClick={closeMenu} className="py-2 text-zinc-800 hover:text-[var(--color-accent)] dark:text-zinc-100">Donate</Link>
              <Link href="/bible-search" onClick={closeMenu} className="py-2 text-zinc-800 hover:text-[var(--color-accent)] dark:text-zinc-100">Bible Search</Link>
            </div>
          </div>
        )}
      </header>

      {/* Home */}
      <section id="home" className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">Welcoming all to Jesus Ministries</h1>
            <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
              A community dedicated to worship, teaching, fellowship, and service. Join us as we grow in faith and share the love of Christ.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#registration" className="inline-flex items-center justify-center rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white shadow hover:brightness-110">Register Now</a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-md border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800">Contact Us</a>
            </div>
            <SocialBar />
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <SpeakVerse />
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="col-span-2 space-y-4">
            <h2 className="text-3xl font-bold">About Us</h2>
            <p className="text-zinc-700 dark:text-zinc-300">
              Jesus Ministries exists to glorify God by preaching the Gospel, discipling believers, and serving our community. We gather for worship, study Scripture, and encourage one another to live out the teachings of Christ.
            </p>
            <p className="text-zinc-700 dark:text-zinc-300">
              Our ministry includes weekly services, prayer meetings, youth and children programs, outreach initiatives, and counseling. We welcome everyone regardless of background.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-lg font-semibold">Service Times</h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>Sunday Worship: 10:00 AM</li>
              <li>Midweek Prayer: Wednesday 7:00 PM</li>
              <li>Youth Fellowship: Saturday 5:00 PM</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-3xl font-bold">Gallery</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bibleVerses.map((v) => (
            <figure key={v.ref} className="group rounded-2xl border border-zinc-200 bg-white/70 p-5 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="h-36 w-full rounded-xl bg-gradient-to-br from-indigo-500/30 via-sky-500/30 to-violet-500/30 ring-1 ring-inset ring-zinc-200 dark:ring-zinc-700" />
              <figcaption className="mt-4">
                <p className="text-sm text-zinc-700 dark:text-zinc-300">{v.ref}</p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">{v.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Registration */}
      <section id="registration" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-6 text-3xl font-bold">Registration</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-zinc-700 dark:text-zinc-300">
              Register to stay updated about events, programs, and opportunities to serve. Fill in your details and we'll reach out.
            </p>
            <ul className="list-disc pl-5 text-zinc-700 dark:text-zinc-300">
              <li>Community outreach and volunteering</li>
              <li>Discipleship and Bible study groups</li>
              <li>Youth, children, and family ministries</li>
            </ul>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your registration details have been captured (demo). Replace with your backend or form service.");
            }}
            className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium">Full Name</label>
                <input required type="text" className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input required type="email" className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
              </div>
              <div>
                <label className="block text-sm font-medium">Phone</label>
                <input type="tel" className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
              </div>
              <div>
                <label className="block text-sm font-medium">Area of Interest</label>
                <select className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950">
                  <option>Outreach</option>
                  <option>Worship</option>
                  <option>Teaching</option>
                  <option>Youth</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium">Message</label>
              <textarea rows={4} className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
            </div>
            <button type="submit" className="w-full rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:brightness-110">Submit</button>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Note: This demo doesn't send data; integrate your backend or a form service.</p>
          </form>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-6 text-3xl font-bold">Contact Us</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <p className="text-zinc-700 dark:text-zinc-300">Email: contact@jesusministries.example</p>
            <p className="text-zinc-700 dark:text-zinc-300">Phone: +1 (555) 123-4567</p>
            <p className="text-zinc-700 dark:text-zinc-300">Address: 123 Faith Ave, Hope City</p>
            <SocialBar />
          </div>
          <div className="col-span-2 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-lg font-semibold">Send a Message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks for reaching out! (demo)");
              }}
              className="mt-4 space-y-3"
            >
              <input placeholder="Your Name" className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
              <input placeholder="Your Email" type="email" className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
              <textarea placeholder="Message" rows={4} className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
              <div className="flex flex-wrap items-center gap-3">
                <button type="submit" className="rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:brightness-110">Send</button>
                <a className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800" href="mailto:contact@jesusministries.example">Email us</a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200/70 bg-white/60 px-6 py-8 text-center text-sm text-zinc-600 dark:border-zinc-800/70 dark:bg-zinc-950/60 dark:text-zinc-400">
        <p>© {new Date().getFullYear()} Jesus Ministries. All rights reserved.</p>
      </footer>
    </div>
  );
}
