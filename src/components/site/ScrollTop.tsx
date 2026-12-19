"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useT } from "@/i18n/T";
import styles from "./ScrollTop.module.css";

/* Damped spring: zeta below 1 lets the page run a touch past the top and
   bounce back before it settles. OMEGA sets how fast (rad/s). */
const ZETA = 0.62;
const OMEGA = 8.5;
const OMEGA_D = OMEGA * Math.sqrt(1 - ZETA * ZETA);
/** Largest distance the bounce is scaled from, so it stays a nudge on long pages. */
const BOUNCE_SCALE = 420;

/** Spring position from 1 (start) to 0 (rest); negative values are the overshoot. */
function spring(t: number) {
  const decay = Math.exp(-ZETA * OMEGA * t);
  return decay * (Math.cos(OMEGA_D * t) + ((ZETA * OMEGA) / OMEGA_D) * Math.sin(OMEGA_D * t));
}

function springToTop() {
  const html = document.documentElement;
  const start = window.scrollY;
  if (start <= 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, 0);
    return;
  }

  // The page's CSS smooth scrolling would ease every frame on its own.
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  const bounce = Math.min(start, BOUNCE_SCALE);
  const began = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    html.style.scrollBehavior = previous;
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
  };
  // Hand control back the moment the visitor scrolls themselves.
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);

  let crossed = false;
  const step = (now: number) => {
    const t = (now - began) / 1000;
    const x = spring(t);
    if (x < 0) crossed = true;
    // Past the top the page can't go higher, so once the spring crosses the top
    // its swings are mirrored as short drops below the top, sized from `bounce`.
    const y = crossed ? Math.abs(x) * bounce : x * start;
    window.scrollTo(0, y);
    // Stop once even the spring's envelope is under half a pixel.
    const settled = crossed && Math.exp(-ZETA * OMEGA * t) * bounce < 0.5;
    if (t < 1.6 && !settled) frame = requestAnimationFrame(step);
    else {
      window.scrollTo(0, 0);
      stop();
    }
  };
  frame = requestAnimationFrame(step);
}

/** Floating "back to top" button, shown once the visitor is a screen down the page. */
export default function ScrollTop() {
  const t = useT();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      className={styles.button}
      data-shown={shown}
      aria-label={t("Back to top")}
      title={t("Back to top")}
      onClick={() => {
        springToTop();
        // Keyboard users start again from the top of the page.
        document.querySelector<HTMLElement>("a[href], button")?.focus({ preventScroll: true });
      }}
    >
      <ArrowUp size={22} strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
}
