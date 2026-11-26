"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState("");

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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  const contactItems = [
    {
      label: "Email",
      value: "kavyasrieluri1@gmail.com",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      action: () => copy("kavyasrieluri1@gmail.com", "Email"),
      href: "mailto:kavyasrieluri1@gmail.com",
    },
    {
      label: "Phone",
      value: "+91-8008048974",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14h-.08v2.92z"/>
        </svg>
      ),
      action: () => copy("+91-8008048974", "Phone"),
      href: "tel:+918008048974",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/kavya-eluri",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
      action: () => window.open("https://linkedin.com/in/kavya-eluri", "_blank"),
      href: "https://linkedin.com/in/kavya-eluri",
    },
    {
      label: "GitHub",
      value: "github.com/Kavyachowdary7",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
        </svg>
      ),
      action: () => window.open("https://github.com/Kavyachowdary7", "_blank"),
      href: "https://github.com/Kavyachowdary7",
    },
    {
      label: "Location",
      value: "Hyderabad, India",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      action: () => copy("Hyderabad, India", "Location"),
      href: null,
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <p className={styles.tag} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            <span>// 06</span> Contact
          </p>
          <h2 className={styles.heading} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            Let's build something<br /><em>quality</em> together.
          </h2>
          <p className={styles.body} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            I'm actively seeking Software Testing and QA opportunities, including API and backend testing. Whether it's a full-time role, a freelance collaboration, or just a conversation about quality engineering, I'd love to connect.
          </p>
          <p className={styles.body} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            Drop me a message and I'll respond within 24 hours.
          </p>
        </div>

        <div className={styles.right}>
          <div className={styles.contactGrid}>
            {contactItems.map((item) => (
              <div key={item.label} className={styles.contactCard}
                data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
                <div className={styles.contactIcon}>{item.icon}</div>
                <div className={styles.contactInfo}>
                  <div className={styles.contactLabel}>{item.label}</div>
                  <div className={styles.contactValue}>{item.value}</div>
                </div>
                <div className={styles.contactActions}>
                  {item.href && (
                    <a href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className={styles.actionBtn} title={`Go to ${item.label}`}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                        <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                    </a>
                  )}
                  <button className={styles.actionBtn} onClick={item.action} title="Copy">
                    {copied === item.label ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.availBanner} data-reveal style={{opacity:0,transform:"translateY(20px)"}}>
            <span className={styles.availDot} />
            <span>Open to QA / AI Testing roles — available immediately</span>
          </div>
        </div>
      </div>
    </section>
  );
}
