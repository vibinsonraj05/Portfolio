"use client";

import { useState, type FormEvent } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { Reveal } from "../shared/Effects";

const email = "vibinsonrajg03@gmail.com";

export default function Contact() {
  const [opened, setOpened] = useState(false);

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")).trim());
    const body = encodeURIComponent(`${String(data.get("message")).trim()}\r\n\r\nFrom: ${String(data.get("name")).trim()} <${String(data.get("email")).trim()}>`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <section id="contact" className="contact-section section">
      <Reveal className="shell contact-grid">
        <div>
          <p className="eyebrow">Get in Touch</p>
          <h2>Let&apos;s Work <span>Together.</span></h2>
          <p className="muted contact-intro">I&apos;m open to software engineering opportunities and collaborations. Tell me what you have in mind.</p>
          <div className="contact-profiles">
            <p>Connect with me</p>
            <div className="contact-profile-links" role="group" aria-label="Connect with me">
              <a href="https://github.com/vibinsonraj05" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
              <a href="https://linkedin.com/in/vibinson-raj-g" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a>
              <a href={`mailto:${email}`} aria-label="Email"><FiMail aria-hidden="true" /></a>
            </div>
          </div>
          <dl className="contact-details">
            
            <div>
              <FiMapPin aria-hidden="true" />
              <dt>Location</dt>
              <dd><a href="https://www.google.com/maps?q=Bengaluru,India" target="_blank" rel="noreferrer">Bengaluru, India</a></dd>
            </div>
          </dl>
        </div>
        <div className="glass contact-card">
          <div className="contact-form-heading">
            <span><FiSend aria-hidden="true" /></span>
            <h3 id="message-title">Send a Message</h3>
          </div>
          <form className="contact-form" aria-labelledby="message-title" onSubmit={compose} onChange={() => setOpened(false)}>
            <div className="form-row">
              <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            </div>
            <label>Subject<input name="subject" maxLength={140} required /></label>
            <label>Message<textarea name="message" rows={3} maxLength={2000} required /></label>
            <button className="button primary" type="submit"><FiSend aria-hidden="true" /> Open in email app</button>
            <p className="form-note" role="status">{opened ? "Send the draft from your email app. If it didn’t open, use the email address on this page." : "Opens a draft in your email app."}</p>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
