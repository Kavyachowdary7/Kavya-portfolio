"use client";
import { useEffect, useRef } from "react";
import styles from "./About.module.css";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll("[data-reveal]").forEach((el, i) => {
              const elem = el as HTMLElement;
              elem.style.transition = `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s`;
              elem.style.opacity = "1";
              elem.style.transform = "translateY(0)";
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { val: "500+", label: "Bugs logged" },
    { val: "4", label: "Core Projects" },
    { val: "500+", label: "Test Cases Written" },
    { val: "0", label: "Bugs Escaped :)" },
  ];

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <p data-reveal className={styles.tag} style={{opacity:0,transform:"translateY(20px)"}}>
            <span>// 01</span> About Me
          </p>
          <h2 data-reveal className={styles.heading} style={{opacity:0,transform:"translateY(20px)"}}>
            Passionate about<br /><em>Quality</em>, by design.
          </h2>
          <p data-reveal className={styles.body} style={{opacity:0,transform:"translateY(20px)"}}>
            I'm Kavya Sri Eluri, a Quality Assurance Analyst with hands-on experience in Manual Testing for web and mobile applications I specialize in ensuring software reliability through rigorous testing practices rooted in deep understanding of SDLC and Agile methodologies.
          </p>
          <p data-reveal className={styles.body} style={{opacity:0,transform:"translateY(20px)"}}>
            My journey began with a B.Tech in Information Technology from Sri Mittapalli College of Engineering (CGPA: 7.68), where I graduated in 2024. Since then I've been building expertise in test case design, defect tracking, and automation — with a strong focus on modern QA toolchains.
          </p>
          <p data-reveal className={styles.body} style={{opacity:0,transform:"translateY(20px)"}}>
            Beyond manual testing, I'm keen on API and backend testing, with hands-on experience in Postman, payment gateway validation and database verification, and basic knowledge of Python and AI
          </p>
          <div data-reveal className={styles.education} style={{opacity:0,transform:"translateY(20px)"}}>
            <h3 className={styles.eduTitle}>Education</h3>
            <div className={styles.eduList}>
              {[
                { deg: "B.Tech — Information Technology", inst: "Sri Mittapalli College of Engineering", grade: "CGPA 7.68", year: "2020–2024" },
                { deg: "12th", inst: "Narayana Junior College", grade: "CGPA 9.04", year: "" },
                { deg: "10th", inst: "Pragati Talent School", grade: "CGPA 9.5", year: "" },
              ].map(e => (
                <div key={e.deg} className={styles.eduItem}>
                  <div className={styles.eduDeg}>{e.deg}</div>
                  <div className={styles.eduInst}>{e.inst}</div>
                  <div className={styles.eduMeta}><span>{e.grade}</span>{e.year && <span>{e.year}</span>}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div data-reveal className={styles.statsGrid} style={{opacity:0,transform:"translateY(20px)"}}>
            {stats.map(s => (
              <div key={s.label} className={styles.statCard}>
                <div className={styles.statVal}>{s.val}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
          <div data-reveal className={styles.profileCard} style={{opacity:0,transform:"translateY(20px)"}}>
            <div className={styles.profileHeader}>
              <div className={styles.profileAvatar}>KE</div>
              <div>
                <div className={styles.profileName}>Kavya Sri Eluri</div>
                <div className={styles.profileRole}>Quality Analyst · Wipro . Buzops</div>
              </div>
            </div>
            <div className={styles.profileInfo}>
              <div className={styles.infoRow}><span>📍</span><span>Hyderabad,India</span></div>
              <div className={styles.infoRow}><span>📧</span><span>kavyasrieluri1@gmail.com</span></div>
              <div className={styles.infoRow}><span>📱</span><span>+91-8008048974</span></div>
              <div className={styles.infoRow}><span>💼</span><span>wipro . Jun 2026 – present</span></div>
              <div className={styles.infoRow}><span>💼</span><span>Buzops Jan 2025 – Jan 2026</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
