import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import Skills from "./components/credentials/Skills";
import Certification from "./components/credentials/Certification";
import Experience from "./components/journey/Experience";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <div className="shell section section-pair credentials-pair">
          <Skills />
          <Certification />
        </div>
        <section id="journey" className="shell section section-pair journey-pair" aria-labelledby="journey-title">
          <Experience />
        </section>
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
