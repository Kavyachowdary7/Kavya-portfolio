"use client";
import { useEffect, useRef } from "react";
import styles from "./Certifications.module.css";

const certs = [
  {
    title: "Software Testing & QA Fundamentals",
    issuer: "Self-Learning & Industry Practice",
    year: "2024",
    icon: "🧪",
    tags: ["SDLC","STLC","Test Design","Defect Life Cycle"],
    desc: "Comprehensive understanding of testing methodologies, defect lifecycle management, and quality assurance principles applied in production environments.",
  },
  {
    title: "Selenium WebDriver with Python",
    issuer: "Automation Practice — Demoblaze Project",
    year: "2025",
    icon: "🤖",
    tags: ["Selenium","Python","POM","PyTest"],
    desc: "Hands-on automation expertise gained through building a full end-to-end test suite for a live e-commerce platform using Selenium WebDriver and Python.",
  },
  {
    title: "API Testing with Postman",
    issuer: "Practical QA Experience",
    year: "2025",
    icon: "📡",
    tags: ["Postman","REST API","Request Validation","Response Testing"],
    desc: "Practical API testing skills covering request/response validation, authentication flows, and environment management in Postman.",
  },
  {
    title: "Agile & Scrum for QA",
    issuer: "Buzops — On-the-Job Training",
    year: "2025",
    icon: "⚡",
    tags: ["Agile","Scrum","Sprint Planning","Azure DevOps"],
    desc: "Applied Agile methodology in active sprint cycles at Buzops — participating in sprint planning, daily standups, and retrospectives alongside cross-functional teams.",
  },
];

const achievements = [
  { val: "4+", label: "Modules Tested End-to-End" },
  { val: "100%", label: "Release Quality — Zero Escapes" },
  { val: "2", label: "Platforms (Web & Mobile)" },
  { val: "∞", label: "Curiosity for Automation" },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll("[data-reveal]").forEach((el, i) => {
              const elem = el as HTMLElement;
              setTimeout(() => {
                elem.style.transition = "opacity 0.8s ease, transform 0.8s ease";
                elem.style.opacity = "1";
                elem.style.transform = "translateY(0) scale(1)";
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className={styles.certs}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.tag} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            <span>// 04</span> Certifications & Achievements
          </p>
          <h2 className={styles.heading} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            Earned through<br /><em>real work</em>.
          </h2>
        </div>

        <div className={styles.certsGrid}>
          {certs.map((c, i) => (
            <div key={c.title} className={styles.certCard}
              data-reveal style={{opacity:0,transform:"translateY(28px) scale(0.97)"}}>
              <div className={styles.certTop}>
                <span className={styles.certIcon}>{c.icon}</span>
                <span className={styles.certYear}>{c.year}</span>
              </div>
              <h3 className={styles.certTitle}>{c.title}</h3>
              <p className={styles.certIssuer}>{c.issuer}</p>
              <p className={styles.certDesc}>{c.desc}</p>
              <div className={styles.certTags}>
                {c.tags.map(t => <span key={t} className={styles.tag2}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements banner */}
        <div className={styles.achieveBanner} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
          {achievements.map(a => (
            <div key={a.label} className={styles.achieveItem}>
              <div className={styles.achieveVal}>{a.val}</div>
              <div className={styles.achieveLabel}>{a.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
