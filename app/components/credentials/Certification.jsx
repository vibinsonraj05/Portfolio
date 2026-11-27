import { FiAward } from "react-icons/fi";
import { SiCisco, SiPython } from "react-icons/si";

const certifications = [
  ["Introduction to Cybersecurity", "Cisco Academy", "Mar 2026", "https://www.credly.com/badges/45b31100-2144-4e16-a694-41c63d45497c/public_url", SiCisco],
  ["AI For India 2.0", "GUVI", "Aug 2023", "https://www.guvi.in/certificate?id=041p0356858eQ2k9u1", FiAward],
  ["Python Programming", "GUVI", "Aug 2023", "https://www.guvi.in/certificate?id=aq9M0C62h46073Ryf1", SiPython],
];

export default function Certification() {
  return (
    <section id="certifications" className="paired-panel">
      <div className="credential-board certifications-board">
        <div className="board-heading"><span><FiAward aria-hidden="true" /></span><h2>Certifications</h2></div>
        <ul className="credential-list" role="list">
          {certifications.map(([title, issuer, date, url, Icon]) => (
            <li key={title}>
              <Icon className="credential-icon" aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p className="muted">{issuer} · {date}</p>
              </div>
              <a className="credential-link" href={url} target="_blank" rel="noreferrer" aria-label={`View ${title} credential`}>Credential</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
