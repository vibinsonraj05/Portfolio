"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FiChevronDown, FiMail, FiMapPin } from "react-icons/fi";
import portrait from "@/assets/Photo.png";

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="home" className="hero">
      <div className="hero-grid shell">
        <motion.div className="hero-copy" initial={false} animate={reducedMotion ? undefined : { opacity: [0.85, 1], y: [8, 0] }} transition={{ duration: 0.65 }}>
          <p className="eyebrow">MCA Student · PES University</p>
          <h1>Vibinson Raj G</h1>
          <p className="hero-role">Full Stack Developer <span className="role-divider" aria-hidden="true">·</span> Cybersecurity Enthusiast</p>
          <p className="hero-intro">I build full-stack applications and explore how to make software more secure, from application code to the systems it runs on.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View Projects</a>
            <a className="button secondary" href="#contact"><FiMail /> Contact Me</a>
          </div>
        </motion.div>
        <figure className="hero-portrait">
          <span className="hero-portrait-orbit" aria-hidden="true" />
          <span className="hero-portrait-meridian" aria-hidden="true" />
          <div className="hero-portrait-frame">
            <Image src={portrait} alt="Portrait of Vibinson Raj G" sizes="(max-width: 720px) 260px, 375px" fetchPriority="high" loading="eager" />
          </div>
        </figure>
      </div>
      <div className="hero-bottom shell">
        <span><FiMapPin /> Bengaluru, India</span>
        <a href="#projects"><FiChevronDown /> Selected work</a>
      </div>
    </section>
  );
}
