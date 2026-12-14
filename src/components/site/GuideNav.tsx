"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import T, { useT } from "@/i18n/T";
import { GUIDE_ICONS } from "./guideIcons";
import styles from "./guide.module.css";

type Id = keyof typeof GUIDE_ICONS;

/**
 * The topics of the guide. A highlight glides to the one being read: down the
 * side on wide screens, along the top on phones.
 */
export default function GuideNav({ topics }: { topics: { id: Id; title: string }[] }) {
  const t = useT();
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Id>(topics[0].id);

  // The topic being read is the last one whose top has passed a third of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = topics.filter((topic) => (document.getElementById(topic.id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setActive((atEnd ? topics.at(-1) : passed.at(-1))?.id ?? topics[0].id);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [topics]);

  // Keeps the highlight on the active link, also when the language or width changes.
  useLayoutEffect(() => {
    const el = nav.current;
    if (!el) return;
    const place = () => {
      const link = el.querySelector<HTMLElement>("a[aria-current]");
      if (!link) return;
      el.style.setProperty("--x", `${link.offsetLeft}px`);
      el.style.setProperty("--y", `${link.offsetTop}px`);
      el.style.setProperty("--w", `${link.offsetWidth}px`);
      el.style.setProperty("--h", `${link.offsetHeight}px`);
      const slack = (el.clientWidth - link.offsetWidth) / 2;
      el.scrollTo({ left: link.offsetLeft - slack, behavior: "smooth" });
    };
    place();
    const observer = new ResizeObserver(place);
    el.querySelectorAll("a").forEach((a) => observer.observe(a));
    return () => observer.disconnect();
  }, [active]);

  return (
    <nav ref={nav} className={styles.nav} aria-label={t("In this guide")}>
      <span className={styles.glide} aria-hidden="true" />
      {topics.map((topic) => {
        const Icon = GUIDE_ICONS[topic.id];
        return (
          <a key={topic.id} href={`#${topic.id}`} aria-current={active === topic.id ? "location" : undefined}>
            <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
            <T>{topic.title}</T>
          </a>
        );
      })}
    </nav>
  );
}
