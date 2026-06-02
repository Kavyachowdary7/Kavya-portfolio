"use client";
import styles from "./Footer.module.css";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className={styles.footer}>
      <div className={styles.line} />
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.logo}>
            <span className={styles.logoK}>K</span>
            <span className={styles.logoText}>avya Sri Eluri</span>
          </div>
          <p className={styles.role}>Quality Analyst · Automation Testing Enthusiast</p>
          <p className={styles.copy}>© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        <div className={styles.center}>
          <p className={styles.centerLine}>
            <span className={styles.mono}>crafted with</span>
            <span className={styles.heart}>♥</span>
            <span className={styles.mono}>Next.js · Three.js · GSAP</span>
          </p>
        </div>

        <div className={styles.right}>
          <button className={styles.backTop} onClick={scrollTop}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
