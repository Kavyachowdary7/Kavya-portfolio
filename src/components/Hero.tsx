"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fade-in animation
    const tl = [titleRef.current, subtitleRef.current, badgesRef.current];
    tl.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      setTimeout(() => {
        if (!el) return;
        el.style.transition = `opacity 0.9s ease ${0.3 + i * 0.2}s, transform 0.9s ease ${0.3 + i * 0.2}s`;
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 100);
    });
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  return (
    <section id="home" className={styles.hero}>
      {/* BG blurred duplicate */}
      <video ref={bgVideoRef} className={styles.bgVideo}
        src="/assets/hero.mp4" autoPlay loop muted playsInline />
      <div className={styles.bgBlur} />

      {/* Gradients */}
      <div className={styles.gradLeft} />
      <div className={styles.gradBottom} />
      <div className={styles.gradTop} />

      {/* Main video */}
      <div className={styles.videoWrap}>
        <video ref={videoRef} className={styles.video}
          src="/assets/hero.mp4" autoPlay loop muted playsInline />
        <div className={styles.videoGlow} />

        {/* Controls */}
        <div className={styles.controls}>
          <button className={styles.ctrl} onClick={togglePlay} aria-label="Play/Pause">
            {playing ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21"/>
              </svg>
            )}
          </button>
          <button className={styles.ctrl} onClick={toggleMute} aria-label="Mute/Unmute">
            {muted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Text Content */}
      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} />
          Available for opportunities
        </p>
        <h1 ref={titleRef} className={styles.title}>
          Kavya Sri<br />
          <em>Eluri</em>
        </h1>
        <p ref={subtitleRef} className={styles.subtitle}>
          Quality Analyst &nbsp;·&nbsp; salesforce Testing &nbsp;·&nbsp; API &amp; Backend Testing
        </p>
        <div ref={badgesRef} className={styles.badges}>
          {["Manual Testing","Salesforce Testing","API Testing","AI Testing", "Backend Testing","Python","Azure DevOps","Jira","SQL"].map(b => (
            <span key={b} className={styles.badge}>{b}</span>
          ))}
        </div>
        <div className={styles.cta}>
          <button className={styles.ctaPrimary} onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}>
            View Work
          </button>
          <button className={styles.ctaSecondary} onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
            Contact Me
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint}>
        <div className={styles.scrollLine} />
        <span>scroll</span>
      </div>
    </section>
  );
}
