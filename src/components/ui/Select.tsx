"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./Select.module.css";

export interface SelectOption<V extends string> {
  value: V;
  label: string;
}

interface SelectProps<V extends string> {
  /** id for the trigger, so a <label htmlFor> can point at it. */
  id?: string;
  value: V | "";
  options: SelectOption<V>[];
  placeholder: string;
  onChange: (value: V) => void;
  /** Extra class for the trigger, e.g. to match a form's field surface. */
  triggerClassName?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
}

/**
 * Brand dropdown. A button + listbox (not a native <select>) so the open
 * menu matches the header menus: same surface, border, radius, shadow, item
 * hover and spring motion, all from the --maya-dropdown-* tokens.
 *
 * Keyboard: ↑/↓ move, Home/End jump, Enter/Space choose, Esc/Tab close,
 * typing a letter jumps to the first option starting with it.
 */
export default function Select<V extends string>({
  id,
  value,
  options,
  placeholder,
  onChange,
  triggerClassName,
  ...aria
}: SelectProps<V>) {
  const autoId = useId();
  const triggerId = id ?? `${autoId}-trigger`;
  const listId = `${autoId}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<"bottom" | "top">("bottom");

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  const openMenu = useCallback(
    (index = selectedIndex >= 0 ? selectedIndex : 0) => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (rect) {
        const needed = options.length * 44 + 40;
        const below = window.innerHeight - rect.bottom;
        setPlacement(below < needed && rect.top > below ? "top" : "bottom");
      }
      setActive(index);
      setOpen(true);
    },
    [options.length, selectedIndex],
  );

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }, []);

  const choose = (index: number) => {
    const opt = options[index];
    if (opt) onChange(opt.value);
    close();
  };

  // Close when clicking anywhere else.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view.
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openMenu();
        else setActive((i) => Math.min(last, i + 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openMenu();
        else setActive((i) => Math.max(0, i - 1));
        return;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        return;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(last);
        }
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openMenu();
        return;
      case "Escape":
        if (open) {
          // Keep the Escape inside the dropdown (the booking dialog also listens for it).
          e.preventDefault();
          e.stopPropagation();
          close();
        }
        return;
      case "Tab":
        if (open) setOpen(false);
        return;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const ch = e.key.toLowerCase();
          const start = open ? active + 1 : 0;
          const order = [...options.slice(start), ...options.slice(0, start)];
          const hit = order.find((o) => o.label.toLowerCase().startsWith(ch));
          if (hit) {
            const idx = options.indexOf(hit);
            if (open) setActive(idx);
            else onChange(hit.value);
          }
        }
    }
  };

  return (
    <div ref={rootRef} className={styles.root} data-open={open}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className={`${styles.trigger} ${triggerClassName ?? ""} square-keep`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-labelledby={aria["aria-labelledby"] ? `${aria["aria-labelledby"]} ${triggerId}` : undefined}
        aria-describedby={aria["aria-describedby"]}
        aria-invalid={aria["aria-invalid"] || undefined}
        onClick={() => (open ? close(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        <span className={selected ? styles.value : styles.placeholder}>{selected ? selected.label : placeholder}</span>
        <img className={styles.chevron} src="/lander/chevron-down.svg" alt="" width={12} height={12} />
      </button>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        tabIndex={-1}
        className={styles.menu}
        data-placement={placement}
        aria-labelledby={aria["aria-labelledby"]}
      >
        {options.map((opt, i) => (
          <li
            key={opt.value}
            id={`${listId}-${i}`}
            role="option"
            data-index={i}
            aria-selected={opt.value === value}
            data-active={open && i === active}
            className={styles.option}
            onPointerEnter={() => setActive(i)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(i)}
          >
            <span>{opt.label}</span>
            {opt.value === value && (
              <span className={styles.tick} aria-hidden="true">
                ✓
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
