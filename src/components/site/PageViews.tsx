"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { sendPageEvent } from "@/lib/pageEvents";

/** Counts each opened page once, for the founder's Analytics page. */
export default function PageViews() {
  const path = usePathname();
  const counted = useRef("");
  useEffect(() => {
    if (counted.current === path) return;
    counted.current = path;
    sendPageEvent("view");
  }, [path]);
  return null;
}
