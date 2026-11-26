"use client";
import { useEffect, useRef } from "react";
import styles from "./ResumeSection.module.css";

export default function ResumeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll("[data-reveal]").forEach((el, i) => {
              const elem = el as HTMLElement;
              setTimeout(() => {
                elem.style.transition = "opacity 0.9s ease, transform 0.9s ease";
                elem.style.opacity = "1";
                elem.style.transform = "translateY(0)";
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="resume" ref={sectionRef} className={styles.resumeSec}>
      <div className={styles.inner}>
        <div className={styles.glassCard}>
          <div className={styles.bgGlow} />

          <p className={styles.tag} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            <span>// 05</span> Resume
          </p>
          <h2 className={styles.heading} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            Ready to make an<br /><em>impact</em>.
          </h2>
          <p className={styles.sub} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            My resume covers hands-on QA experience, automation skills, project contributions, and a strong academic foundation — everything a recruiter needs to evaluate my profile.
          </p>

          <div className={styles.highlights} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
              {[
                { icon: "💼", text: "Quality Analyst at Wipro" },
                { icon: "🔍", text: "1 Year of QA at Buzops" },
                { icon: "🔌", text: "API & Backend Testing" },
                { icon: "💳", text: "Payments & Salesforce Testing" },
                { icon: "☁️", text: "Jira, Azure DevOps & Agile" },
                { icon: "🎓", text: "B.Tech IT – CGPA 7.68" },
              ].map(h => (
              <div key={h.text} className={styles.highlight}>
                <span>{h.icon}</span>
                <span>{h.text}</span>
              </div>
            ))}
          </div>

          <div className={styles.actions} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            <a href="/assets/kavya_resume.pdf" download="Kavya_Sri_Eluri_Resume.pdf"
              className={styles.downloadBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>
            <a href="/assets/kavya_resume.pdf" target="_blank" rel="noreferrer" className={styles.viewBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
              View Online
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
