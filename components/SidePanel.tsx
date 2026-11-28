"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./StoreShell.module.css";

export function SidePanel({ id, title, onClose, children }: {
  id: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      id={id}
      className={styles.panel}
      aria-labelledby={`${id}-heading`}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className={styles.panelInner}>
        <div className={styles.panelHeader}>
          <h2 id={`${id}-heading`}>{title}</h2>
          <button type="button" className={styles.iconButton} onClick={onClose} aria-label={`Close ${title.toLowerCase()}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
