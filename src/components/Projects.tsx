"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Projects.module.css";

const projects = [
  {
    id: "01",
    name: "Demoblaze E-Commerce Automation",
    tagline: "End-to-end test automation for a live e-commerce platform",
    tech: ["Python", "Selenium WebDriver", "PyTest", "GitHub", "Page Object Model"],
    type: "Automation Testing",
    status: "Completed",
    repo: "https://github.com/Kalyan1511/Demoblaze_Automation_NextgenQA.git",
    description: "Collaborated with a team to build a full Selenium automation suite for Demoblaze — a real-world e-commerce web application. Designed reusable Page Object Model (POM) architecture, automated critical user journeys including product browsing, cart management, checkout, and user authentication flows.",
    responsibilities: [
      "Designed POM-based test framework from scratch with Python & Selenium",
      "Automated end-to-end flows: login, product selection, cart, checkout",
      "Wrote modular, maintainable test scripts for cross-browser execution",
      "Collaborated via Git/GitHub with team using feature-branch workflow",
      "Integrated test reporting for clear pass/fail traceability",
    ],
    outcomes: ["Reduced manual regression effort by ~60%", "Achieved 95%+ automation coverage for critical flows", "Team collaboration across 4 engineers"],
    color: "#FF6B2B",
  },
  {
    id: "02",
    name: "Point of Sale (POS) System",
    tagline: "QA across web & mobile for a multi-location POS platform",
    tech: ["Manual Testing", "Azure DevOps", "Regression Testing", "Smoke Testing", "UI Testing"],
    type: "Manual & Functional Testing",
    status: "Ongoing",
    repo: null,
    description: "Led QA for a comprehensive Point of Sale system enabling smooth product purchases and payment processing across main and franchise locations. Ensured accurate pricing, tax calculation, and adherence to franchise-specific configuration rules across both web and mobile platforms.",
    responsibilities: [
      "Executed smoke, sanity, and regression testing for all POS features",
      "Verified multi-location pricing and franchise configuration rules",
      "Tested transactions using multiple payment methods (cash, card, etc.)",
      "Collaborated with developers during Agile sprint planning and reviews",
      "Logged and tracked defects in Azure DevOps through full resolution cycle",
    ],
    outcomes: ["Zero critical defects post-release", "Covered 100+ test scenarios across payment flows", "Ensured consistent UX across web & mobile"],
    color: "#40A0FF",
  },
  {
    id: "03",
    name: "Convenience Fee Module",
    tagline: "Precision testing for dynamic fee calculation logic",
    tech: ["Manual Testing", "UI Testing", "Functional Testing", "Azure DevOps"],
    type: "Module Testing",
    status: "Completed",
    repo: null,
    description: "Tested a complex convenience fee module where fees are applied based on payment method — either fixed or percentage-based — with different rules for bank vs card transactions. Ensured surcharge calculations displayed accurately at item and total level across all platforms.",
    responsibilities: [
      "Created comprehensive test cases covering all payment and fee scenarios",
      "Executed tests on both web and mobile application surfaces",
      "Verified UI consistency and mathematical calculation accuracy",
      "Coordinated with developers to validate bug fixes and verify re-tests",
    ],
    outcomes: ["100% fee calculation accuracy validated", "UI consistency confirmed across devices", "All edge cases documented and resolved"],
    color: "#FF6B2B",
  },
  {
    id: "04",
    name: "Payouts & Financial Reporting",
    tagline: "Validating financial accuracy in payment collection & reporting",
    tech: ["Manual Testing", "Functional Testing", "Regression Testing", "Azure DevOps"],
    type: "Functional Testing",
    status: "Completed",
    repo: null,
    description: "Verified that the system correctly collects and records amounts for all payment types including cash, card, and other methods. Ensured surcharges, taxes, and convenience fees are accurately reflected in payout reports matching actual transactions.",
    responsibilities: [
      "Analyzed business requirements and identified comprehensive test scenarios",
      "Designed and executed manual test cases for all payout workflows",
      "Performed functional and regression testing on the web application",
      "Validated payout reports against actual transaction records",
      "Logged defects and tracked until full resolution",
    ],
    outcomes: ["Financial report accuracy at 100%", "All payment types validated across edge cases", "Defect-free payout release achieved"],
    color: "#40A0FF",
  },
  {
    id: "05",
    name: "HIBU",
    tagline: "Ensuring quality across digital marketing and customer management workflows",
    tech: ["Manual Testing", "Functional Testing", "Regression Testing", "Salesforce", "API Testing", "Postman", "Jira"],
    type: "Functional & Backend Testing",
    status: "In Progress",
    repo: null,
    description: "Hibu is a digital marketing company that provides online marketing and customer management solutions to small businesses. As a Quality Analyst at Wipro, I test customer-facing and internal workflows, including Salesforce-based processes, to keep them accurate and stable across releases.",
    responsibilities: [
      "Analyzed requirements and created functional and regression test cases",
      "Performed Salesforce testing to validate business workflows",
      "Carried out backend and API testing using Postman with database validation",
      "Logged and tracked defects in Jira until resolution",
      "Supported release validation and collaborated with developers and BAs",
    ],
    outcomes: ["Stable, defect-tracked releases", "Workflows validated across Salesforce, API and database layers"],
    color: "#40A0FF",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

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
                elem.style.transform = "translateY(0)";
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className={styles.projects}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.tag} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            <span>// 03</span> Projects
          </p>
          <h2 className={styles.heading} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            Work that speaks<br /><em>for itself</em>.
          </h2>
        </div>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <div key={p.id} className={`${styles.card} ${active === i ? styles.cardOpen : ""}`}
              data-reveal style={{opacity:0,transform:"translateY(30px)"}}>
              <div className={styles.cardHeader} onClick={() => setActive(active === i ? null : i)}>
                <div className={styles.cardMeta}>
                  <span className={styles.cardId}>{p.id}</span>
                  <span className={styles.cardType} style={{color: p.color}}>{p.type}</span>
                  <span className={`${styles.cardStatus} ${p.status === "Ongoing" ? styles.ongoing : ""}`}>
                    {p.status}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{p.name}</h3>
                <p className={styles.cardTagline}>{p.tagline}</p>
                <div className={styles.techRow}>
                  {p.tech.map(t => <span key={t} className={styles.tech}>{t}</span>)}
                </div>
                <div className={styles.toggle}>{active === i ? "−" : "+"}</div>
              </div>

              {active === i && (
                <div className={styles.cardBody}>
                  <p className={styles.desc}>{p.description}</p>
                  <div className={styles.twoCol}>
                    <div>
                      <h4 className={styles.colTitle}>Responsibilities</h4>
                      <ul className={styles.list}>
                        {p.responsibilities.map(r => <li key={r}>{r}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className={styles.colTitle}>Outcomes</h4>
                      <ul className={styles.list}>
                        {p.outcomes.map(o => (
                          <li key={o} className={styles.outcome}>{o}</li>
                        ))}
                      </ul>
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer" className={styles.repoBtn}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                          </svg>
                          View on GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
