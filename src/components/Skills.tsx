"use client";
import { useEffect, useRef } from "react";
import styles from "./Skills.module.css";

const skills = [
  { name: "Manual Testing", icon: "🔍", level: 90, cat: "Testing" },
  { name: "Backend Testing", icon: "🛠️", level: 75, cat: "Testing" },
  { name: "API Testing (Postman)", icon: "📡", level: 78, cat: "Testing" },
  { name: "Regression Testing", icon: "🔄", level: 85, cat: "Testing" },
  { name: "Smoke & Sanity Testing", icon: "💨", level: 87, cat: "Testing" },
  { name: "Salesforce Testing", icon: "☁️", level: 70, cat: "Testing" },
  { name: "Stripe / Square / PayPal", icon: "💳", level: 75, cat: "Payments" },
  { name: "QBO & Jobber", icon: "🧾", level: 70, cat: "Payments" },
  { name: "Jira", icon: "📋", level: 80, cat: "Tools" },
  { name: "Azure DevOps (ADO)", icon: "🚀", level: 82, cat: "Tools" },
  { name: "Git & GitHub", icon: "🌿", level: 74, cat: "Tools" },
  { name: "SQL / MySQL / Oracle", icon: "🗄️", level: 70, cat: "Database" },
  { name: "MongoDB (Basic)", icon: "🍃", level: 50, cat: "Database" },
  { name: "Python (Basic)", icon: "🐍", level: 50, cat: "Basics" },
  { name: "AI (Basic)", icon: "🤖", level: 45, cat: "Basics" },
  { name: "SDLC / STLC", icon: "♻️", level: 88, cat: "Process" },
  { name: "Agile / Scrum", icon: "⚡", level: 80, cat: "Process" },
];

const cats = ["All", "Testing", "Payments", "Tools", "Database", "Basics", "Process"];


export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const filterRef = useRef<string>("All");
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll("[data-reveal]").forEach((el, i) => {
              const elem = el as HTMLElement;
              setTimeout(() => {
                elem.style.transition = `opacity 0.7s ease, transform 0.7s ease`;
                elem.style.opacity = "1";
                elem.style.transform = "translateY(0)";
              }, i * 80);
            });
            // Animate bars
            e.target.querySelectorAll("[data-bar]").forEach((el) => {
              const elem = el as HTMLElement;
              const target = elem.getAttribute("data-bar") || "0";
              setTimeout(() => {
                elem.style.width = target + "%";
              }, 400);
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
    <section id="skills" ref={sectionRef} className={styles.skills}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.tag} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            <span>// 02</span> Skills & Expertise
          </p>
          <h2 className={styles.heading} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            Tools I wield with<br /><em>precision</em>.
          </h2>
          <p className={styles.sub} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            A curated stack refined through real-world QA engagements — from functional testing to full automation pipelines.
          </p>
        </div>

        <div className={styles.grid} ref={cardsRef}>
          {skills.map((s, i) => (
            <div key={s.name} className={styles.card}
              data-reveal style={{opacity:0, transform:"translateY(24px)"}}>
              <div className={styles.cardTop}>
                <span className={styles.icon}>{s.icon}</span>
                <span className={styles.catBadge}>{s.cat}</span>
              </div>
              <div className={styles.skillName}>{s.name}</div>
              <div className={styles.barWrap}>
                <div className={styles.barTrack}>
                  <div className={styles.bar} data-bar={s.level} style={{width:0}} />
                </div>
                <span className={styles.pct}>{s.level}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tools row */}
        <div className={styles.toolsRow} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
          {["Selenium","Python","Postman","Azure DevOps","Jira","Git","GitHub","MySQL","Oracle","PyTest","TestNG"].map(t => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
