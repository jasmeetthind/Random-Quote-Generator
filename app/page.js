"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

function pad(num) {
  return String(num).padStart(5, "0");
}

const INITIAL_BG_URL =
  "https://images.unsplash.com/photo-1765476608471-c30c09564def?fm=jpg&q=60&w=2400&auto=format&fit=crop";

function getRandomMountainImageUrl() {
  // Use reliable Unsplash URLs that work well with Next.js
  const randomNum = Math.floor(Math.random() * 3);
  const urls = [
    "https://images.unsplash.com/photo-1765476608471-c30c09564def?fm=jpg&q=60&w=2400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2400&q=60&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=2400&q=60&auto=format&fit=crop",
  ];
  return urls[randomNum];
}

export default function Home() {
  const [quote, setQuote] = useState(null);
  const [bgImageUrl, setBgImageUrl] = useState(INITIAL_BG_URL);
  const [loading, setLoading] = useState(true);
  const [flipping, setFlipping] = useState(false);
  const [drawCount, setDrawCount] = useState(0);
  const [errorNote, setErrorNote] = useState(false);
  // Random numbers must never be generated during the initial render, since
  // that render happens once on the server and again on the client during
  // hydration — two different random values there causes a hydration
  // mismatch. Start at null and only randomize inside useEffect/handlers,
  // which run client-side only.
  const [displayedNo, setDisplayedNo] = useState(null);
  const seenNumbers = useRef(new Set());

  const nextCatalogNumber = useCallback(() => {
    let n;
    do {
      n = Math.floor(Math.random() * 90000) + 10000;
    } while (seenNumbers.current.has(n) && seenNumbers.current.size < 90000);
    seenNumbers.current.add(n);
    return n;
  }, []);

  const fetchQuote = useCallback(async (isFirst = false) => {
    if (!isFirst) setFlipping(true);
    setErrorNote(false);
    try {
      // Fetch new background image
      const newBgUrl = getRandomMountainImageUrl();
      setBgImageUrl(newBgUrl);
      
      const res = await fetch("/api/quote", { cache: "no-store" });
      const data = await res.json();
      if (!isFirst) {
        // let the flip animation reach its midpoint before swapping content
        await new Promise((r) => setTimeout(r, 260));
      }
      setQuote(data);
      setErrorNote(data.source !== "live");
      setDisplayedNo(nextCatalogNumber());
      setDrawCount((c) => c + 1);
    } catch {
      setErrorNote(true);
    } finally {
      setLoading(false);
      setTimeout(() => setFlipping(false), 320);
    }
  }, [nextCatalogNumber]);

  useEffect(() => {
    setDisplayedNo(nextCatalogNumber());
    fetchQuote(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink px-6 py-16 sm:py-24">
      <Image
        src={bgImageUrl}
        alt="Mountain scenery landscape"
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      {/* light vignette only, so the photo reads clearly and text near the edges stays legible */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/55 via-transparent to-ink/70"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-grain" aria-hidden="true" />

      <a
        href="https://unsplash.com/photos/snowy-mountains-under-a-starry-night-sky-SumjjLhysZM"
        target="_blank"
        rel="noreferrer noopener"
        className="absolute bottom-3 right-4 z-10 font-mono text-[9px] uppercase tracking-[0.15em] text-slate/60 hover:text-brass"
      >
        Photo: Marek Piwnicki / Unsplash
      </a>

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <header className="mb-12 text-center [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
          <h1 className="mt-3 font-display text-3xl italic text-ivory sm:text-4xl">
            Commonplace
          </h1>
          <p className="mt-2 font-mono text-xs text-slate">
            a small catalog of borrowed courage
          </p>
        </header>

        <section
          aria-live="polite"
          className="w-full [perspective:1600px]"
        >
          <div
            className={`relative w-full rounded-sm border border-ink-line bg-ink-panel/75 px-7 pb-8 pt-10 shadow-[0_25px_60px_-25px_rgba(0,0,0,0.7)] transition-transform duration-[320ms] ease-in-out sm:px-10 sm:pb-10 sm:pt-12 ${
              flipping ? "[transform:rotateX(90deg)] opacity-40" : "[transform:rotateX(0deg)] opacity-100"
            }`}
          >
            {/* punch holes */}
            <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 gap-10">
              <span className="h-5 w-5 rounded-full bg-ink shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]" />
              <span className="h-5 w-5 rounded-full bg-ink shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]" />
            </div>

            <div className="flex items-baseline justify-between border-b border-dashed border-ink-line pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
              <span>No. {displayedNo === null ? "·····" : pad(displayedNo)}</span>
              <span className="text-brass-dim">{quote?.tag || "motivation"}</span>
            </div>

            <div className="relative mt-8 min-h-[9rem]">
              {loading ? (
                <div className="space-y-3 pt-2" role="status" aria-label="Loading quote">
                  <div className="h-4 w-full animate-pulse rounded-sm bg-ink-line/60" />
                  <div className="h-4 w-5/6 animate-pulse rounded-sm bg-ink-line/60" />
                  <div className="h-4 w-2/3 animate-pulse rounded-sm bg-ink-line/60" />
                </div>
              ) : (
                <p className="relative font-display text-xl italic leading-snug text-ivory sm:text-2xl">
                  {quote?.text}
                </p>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-dashed border-ink-line pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
                {errorNote ? "from the local catalog" : "drawn live"}
              </span>
              <span className="font-mono text-sm text-slate">
                — {loading ? "…" : quote?.author}
              </span>
            </div>
          </div>
        </section>

        <button
          type="button"
          onClick={() => fetchQuote(false)}
          disabled={flipping || loading}
          className="group relative mt-10 inline-flex items-center gap-3 rounded-sm border border-brass/60 bg-ink-panel/90 px-6 py-3 font-mono text-xs uppercase tracking-[0.3em] text-brass shadow-[0_10px_25px_-10px_rgba(0,0,0,0.8)] transition-all duration-150 hover:-translate-y-0.5 hover:border-brass hover:bg-brass/10 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-brass transition-transform duration-150 group-hover:scale-125" />
          {loading ? "Fetching" : "New Quote"}
        </button>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-slate/70 [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]">
          cards drawn this visit: {pad(drawCount).slice(-3)}
        </p>
      </div>
    </main>
  );
}
