"use client";

import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX, FiMail } from "react-icons/fi";

const links = [
  ["home", "Home"], ["skills", "Skills"],
  ["journey", "Career Journey"], ["projects", "Projects"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = Math.min(200, window.innerHeight * 0.3);
        const linked = sections.find((section) => section && `#${section.id}` === window.location.hash);
        const current = linked && Math.abs(linked.getBoundingClientRect().top - marker) < marker
          ? linked
          : sections.reduce<HTMLElement | null>((closest, section) => {
            if (!section) return closest;
            const top = section.getBoundingClientRect().top;
            return top <= marker && (!closest || top > closest.getBoundingClientRect().top) ? section : closest;
          }, null);
        setActive(current?.id ?? "home");
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="nav-frame">
      <nav ref={navRef} className="nav glass" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Vibinson Raj G, home">
          <span className="brand-mark" aria-hidden="true">V<span>.</span></span>
          <span>Vibinson<span className="brand-last"> Raj G</span></span>
        </a>
        <div className="nav-links" id="nav-links" data-open={open}>
          {links.map(([id, label]) => (
            <a key={id} className={id === "contact" ? "mobile-contact" : undefined} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-contact" href="#contact" aria-current={active === "contact" ? "location" : undefined}><FiMail /> Contact</a>
        <button ref={menuButton} className="nav-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav-links" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
}
