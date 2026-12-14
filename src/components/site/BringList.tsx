"use client";

import { Check } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { BRING } from "@/data/patientGuide";
import T from "@/i18n/T";
import styles from "./guide.module.css";

// What has been packed stays ticked when the page is opened again.
const KEY = "maya-bring";
const listeners = new Set<() => void>();
let packed: string | undefined;

function read(): string {
  if (packed === undefined) {
    packed = "";
    try {
      packed = localStorage.getItem(KEY) ?? "";
    } catch {
      // Storage is blocked: the ticks last until the page is closed.
    }
  }
  return packed;
}

function write(ids: string[]) {
  packed = ids.join(",");
  try {
    localStorage.setItem(KEY, packed);
  } catch {
    // As above.
  }
  listeners.forEach((fn) => fn());
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

/** "What to bring", for a visit or a stay, with things to tick off while packing. */
export default function BringList() {
  const [tab, setTab] = useState(0);
  const ticked = useSyncExternalStore(subscribe, read, () => "").split(",").filter(Boolean);
  const list = BRING[tab];
  const idOf = (i: number) => `${list.id}-${i}`;
  const done = list.items.filter((_, i) => ticked.includes(idOf(i))).length;
  const total = list.items.length;

  return (
    <div className={styles.bring}>
      <div className={styles.tabs} data-tab={tab} role="group">
        {BRING.map((b, i) => (
          <button key={b.id} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>
            <T>{b.title}</T>
          </button>
        ))}
      </div>

      <div className={styles.progress}>
        <span style={{ transform: `scaleX(${done / total})` }} />
      </div>
      <p className={styles.progressText} role="status">
        {done === total ? (
          <T>All packed. Have a safe trip.</T>
        ) : (
          <T done={done} total={total}>
            {"{done} of {total} ready"}
          </T>
        )}
      </p>

      <ul key={list.id} className={styles.things}>
        {list.items.map((item, i) => {
          const id = idOf(i);
          const on = ticked.includes(id);
          return (
            <li key={id}>
              <label>
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => write(on ? ticked.filter((x) => x !== id) : [...ticked, id])}
                />
                <span className={styles.box} aria-hidden="true">
                  <Check size={18} strokeWidth={2.5} />
                </span>
                <span>
                  <T>{item}</T>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
