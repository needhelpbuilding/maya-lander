"use client";

import { Fragment, useCallback, type ReactNode } from "react";
import { HINDI } from "./hindi";
import { useLanguage } from "./language";

/**
 * Text in the visitor's language. Write the English; its Hindi is in hindi.ts.
 * A line break in the text becomes <br>, and {name} is filled from the prop of that name.
 */
export default function T({ children, ...values }: { children: string } & Record<string, ReactNode>) {
  const lang = useLanguage();
  const text = (lang === "hi" && HINDI[children]) || children;
  return text.split(/(\n|\{\w+\})/).map((part, i) => {
    if (part === "\n")
      return (
        <Fragment key={i}>
          {" "}
          <br />
        </Fragment>
      );
    const name = /^\{(\w+)\}$/.exec(part)?.[1];
    return <Fragment key={i}>{name ? values[name] : part}</Fragment>;
  });
}

/** The same for labels and alt texts, which must be plain strings. */
export function useT() {
  const lang = useLanguage();
  return useCallback((text: string) => (lang === "hi" && HINDI[text]) || text, [lang]);
}
