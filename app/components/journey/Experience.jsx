import Image from "next/image";
import { FiBookOpen, FiCompass } from "react-icons/fi";
import pesLogo from "@/assets/education/pes-university.webp";
import tJohnLogo from "@/assets/education/t-john.webp";
import { TiltCard } from "../shared/Effects";

const education = [
  ["Master of Computer Applications (MCA)", "PES University", "2025–Present", pesLogo],
  ["Bachelor of Computer Applications (BCA)", "T. John College", "2021–2024", tJohnLogo],
];

export default function Experience() {
  return (
    <>
      <section id="education" className="paired-panel">
        <div className="credential-board education-board">
          <div className="board-heading"><span><FiBookOpen aria-hidden="true" /></span><h2>Education<span>.</span></h2></div>
          <ol className="timeline">
            {education.map(([degree, institution, dates, logo]) => (
              <TiltCard as="li" className="glass timeline-card" maxTilt={3} key={degree}>
                <span className="education-logo"><Image src={logo} alt="" sizes="(max-width: 440px) 48px, 68px" /></span>
                <div><h3>{degree}</h3><p className="muted">{institution} · Bengaluru, India</p></div>
                <span className="timeline-date">{dates}</span>
              </TiltCard>
            ))}
          </ol>
        </div>
      </section>
      <section id="experience" className="paired-panel">
        <div className="credential-board launchpad-board">
          <div className="board-heading"><span><FiCompass aria-hidden="true" /></span><h2 id="journey-title">Career Journey</h2></div>
          <TiltCard className="glass career-card" maxTilt={3}>
            <div className="career-icon" aria-hidden="true">
              <span className="career-orbit" />
              <span className="career-rocket"><i /></span>
            </div>
            <h3>The Journey Begins Here</h3>
            <p className="muted career-description">Building skills, creating projects, and preparing for my first professional opportunity.</p>
            <p className="career-status">Open to Opportunities</p>
            <p className="career-caption">My first chapter is yet to be written.</p>
          </TiltCard>
        </div>
      </section>
    </>
  );
}
