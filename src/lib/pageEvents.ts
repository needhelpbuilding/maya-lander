// Browser side of /api/page-view. A visit is a random number for this tab,
// without a cookie and without anything about the person.

const VISIT = "maya-visit";

export function sendPageEvent(kind: "view" | "booking_opened" | "enquiry_sent") {
  try {
    let visit = sessionStorage.getItem(VISIT);
    const first = !visit;
    if (!visit) {
      visit = crypto.randomUUID();
      sessionStorage.setItem(VISIT, visit);
    }
    // The link a visit came from may hold private words, so only its site is sent.
    const referrer = first && document.referrer ? new URL(document.referrer).origin : "";
    const body = JSON.stringify({ kind, path: window.location.pathname, visit, first, referrer });
    navigator.sendBeacon("/api/page-view", body);
  } catch {
    // Counting must never disturb the page.
  }
}
