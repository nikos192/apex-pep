import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./SupportPage.module.css";

export function SupportPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className={`container-custom ${styles.page}`}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
      <header className={styles.heading}><h1>{title}</h1><p>{intro}</p></header>
      {children}
    </div>
  );
}
