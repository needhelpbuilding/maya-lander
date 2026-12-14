import { NotConnected, hospitalRpc } from "@/lib/hospitalDb";

// Counts one opened page for the founder's Analytics page. Nothing about the
// person is kept: no IP address, no cookie, no name. `visit` is a random number
// that the browser forgets when the tab is closed (components/site/PageViews).
// The health blog sends its pages here too.

const KINDS = ["view", "booking_opened", "enquiry_sent"];
const PATH = /^\/[A-Za-z0-9/_-]{0,150}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const BOT = /bot\b|crawl|spider|slurp|preview|lighthouse|headless|facebookexternalhit|whatsapp|curl|wget|python|monitor/i;

const SOURCES: [RegExp, string][] = [
  [/(^|\.)google\./, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\./, "Yahoo"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "Facebook"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "WhatsApp"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"],
  [/(^|\.)(twitter\.com|x\.com|t\.co)$/, "X"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/(^|\.)justdial\.com$/, "Justdial"],
  [/(^|\.)practo\.com$/, "Practo"],
];

const OURS = /(^|\.)mayahospital\.care$/;

/** The site a visit came from. Only its name, never the full address. */
function sourceOf(referrer: string): string | null {
  if (!referrer) return "Came directly";
  let host: string;
  try {
    host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "Came directly";
  }
  if (OURS.test(host) || host === "localhost") return "Another Maya page";
  return SOURCES.find(([site]) => site.test(host))?.[1] ?? host.slice(0, 60);
}

const deviceOf = (agent: string) =>
  /ipad|tablet|android(?!.*mobile)/i.test(agent) ? "Tablet" : /mobi|iphone|android/i.test(agent) ? "Phone" : "Computer";

export async function POST(req: Request) {
  const done = new Response(null, { status: 204 });
  // Test deployments share the live database and must not count.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return done;
  const agent = req.headers.get("user-agent") ?? "";
  if (!agent || BOT.test(agent)) return done;
  // Only our own pages are counted.
  const origin = req.headers.get("origin");
  try {
    const host = new URL(origin ?? "").hostname;
    if (!OURS.test(host) && host !== new URL(req.url).hostname) return done;
  } catch {
    return done;
  }

  const text = await req.text();
  if (text.length > 1000) return new Response(null, { status: 413 });
  let e: Record<string, unknown>;
  try {
    e = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  const path = typeof e?.path === "string" ? e.path.replace(/(.)\/+$/, "$1") : "";
  if (!KINDS.includes(e?.kind as string) || !PATH.test(path) || !UUID.test(String(e.visit))) return new Response(null, { status: 400 });

  try {
    const { ok, status } = await hospitalRpc(
      "record_page_event",
      {
        p_kind: e.kind,
        p_path: path,
        p_visit: e.visit,
        p_device: deviceOf(agent),
        p_source: e.first === true ? sourceOf(typeof e.referrer === "string" ? e.referrer : "") : null,
      },
      4_000,
    );
    if (!ok) console.error("page-view: database refused", status);
  } catch (err) {
    if (!(err instanceof NotConnected)) console.error("page-view: database unreachable", err instanceof Error ? err.name : "");
  }
  return done;
}
