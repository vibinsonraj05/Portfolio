"use client";

import { useRef, useState, type ReactNode } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function SkillsDisclosure({ preview, more }: { preview: ReactNode; more: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const list = useRef<HTMLDivElement>(null);

  function toggle() {
    if (expanded && list.current) list.current.scrollTop = 0;
    setExpanded(!expanded);
  }

  return (
    <div className="skills-disclosure" data-expanded={expanded}>
      <div ref={list} className="skills-overview" role="region" aria-labelledby="skills-title" tabIndex={expanded ? 0 : undefined}>
        {preview}
        <div className="skills-reveal" id="skills-more" inert={!expanded}>
          <div>{more}</div>
        </div>
      </div>
      <button className="skills-toggle" type="button" aria-expanded={expanded} aria-controls="skills-more" onClick={toggle}>
        {expanded ? "Show Less" : "Explore All Skills"}
        <span><FiChevronDown aria-hidden="true" /></span>
      </button>
    </div>
  );
}
