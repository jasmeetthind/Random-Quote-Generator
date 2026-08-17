import { NextResponse } from "next/server";
import { randomLocalQuote } from "./quotes";

export const dynamic = "force-dynamic";

// Tries a live quote API first, and falls back to the local catalog
// if the network call fails, times out, or is rate-limited.
export async function GET() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const res = await fetch("https://zenquotes.io/api/random", {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) throw new Error(`Upstream status ${res.status}`);

    const data = await res.json();
    const entry = Array.isArray(data) ? data[0] : null;

    if (!entry?.q) throw new Error("Malformed upstream response");

    return NextResponse.json({
      text: entry.q,
      author: entry.a || "Unknown",
      tag: null,
      source: "live",
    });
  } catch (err) {
    return NextResponse.json(randomLocalQuote());
  }
}
