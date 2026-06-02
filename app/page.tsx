"use client";
import dynamic from "next/dynamic";
import Cursor from "../src/components/Cursor";
import Nav from "../src/components/Nav";
import Hero from "../src/components/Hero";
import About from "../src/components/About";
import Skills from "../src/components/Skills";
import Projects from "../src/components/Projects";
import Certifications from "../src/components/Certifications";
import ResumeSection from "../src/components/ResumeSection";
import Contact from "../src/components/Contact";
import Footer from "../src/components/Footer";

const ThreeCanvas = dynamic(() => import("../src/components/ThreeCanvas"), { ssr: false });

export default function Home() {
  return (
    <>
      <Cursor />
      <ThreeCanvas />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
