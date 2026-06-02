"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Nav.module.css";

const links = ["Home","About","Skills","Projects","Certifications","Resume","Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id.toLowerCase());
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav ref={navRef} className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.logo}>
        <span className={styles.logoK}>K</span>
        <span className={styles.logoText}>avya</span>
        <span className={styles.logoTag}>// QA</span>
      </div>
      <ul className={`${styles.links} ${open ? styles.open : ""}`}>
        {links.map(l => (
          <li key={l}>
            <button onClick={() => scrollTo(l)} className={styles.link}>{l}</button>
          </li>
        ))}
      </ul>
      <button className={styles.burger} onClick={() => setOpen(!open)} aria-label="Menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}
