import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiBookOpen } from "react-icons/fi";
import { TiltCard } from "../shared/Effects";
import cyberArenaArt from "@/assets/projects/cyber-arena.webp";
import sealedFileArt from "@/assets/projects/sealed-file.webp";

const projects = [
  {
    title: "Cyber Arena", type: "Cybersecurity", artwork: cyberArenaArt,
    status: "Working",
    description: "A gamified cybersecurity simulation platform.",
    tags: ["Cybersecurity simulation", "Gamification"],
  },
  {
    title: "Sealed File Integrity Checker", type: "Security tooling", artwork: sealedFileArt,
    status: "Working",
    description: "File integrity monitoring that uses SHA-256 hashes to detect changes.",
    tags: ["SHA-256", "File integrity"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="shell section work-pair" aria-labelledby="projects-title">
      <div className="credential-board work-board">
        <div className="work-heading">
          <h2 id="projects-title">Featured Projects</h2>
          <a className="text-link" href="https://github.com/vibinsonraj05" target="_blank" rel="noreferrer"><FaGithub /> GitHub profile</a>
        </div>
        <div className="project-grid">
          {projects.map(({ title, type, artwork, description, tags, status }) => (
            <TiltCard className="project-card glass" key={title}>
              <div className="project-art">
                <Image src={artwork} alt="" fill sizes="(max-width: 360px) 48px, (max-width: 720px) 64px, (max-width: 1250px) 14vw, 168px" />
              </div>
              <div className="project-copy">
                <div className="project-meta">
                  <p className="eyebrow">{type}</p>
                  {status && <span className="project-status">{status}</span>}
                </div>
                <h3>{title}</h3>
                <p className="muted">{description}</p>
                <ul className="tags" aria-label="Project details">
                  {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </TiltCard>
          ))}
        </div>

      </div>
      <section id="blog" className="credential-board work-board certifications-board" aria-labelledby="blog-title">
        <div className="work-heading"><h2 id="blog-title">Blogs</h2></div>
        <div className="blog-content">
          <FiBookOpen aria-hidden="true" />
          <p className="muted">Articles and notes on cybersecurity and software development are in progress.</p>
        </div>
      </section>
    </section>
  );
}
