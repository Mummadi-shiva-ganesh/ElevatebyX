import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clapperboard,
  Film,
  Layers3,
  Play,
  Sparkles,
} from "lucide-react";
import { Button } from "./components/ui/button";
import "./styles.css";

import reel1Cover from "./assets/reel1.jpg";
import reel2Cover from "./assets/reel2.jpg";
import reel3Cover from "./assets/reel3.jpg";

const navItems = ["Work", "Services", "Process", "Contact"];

const projects = [
  {
    title: "Proud of that decision?",
    type: "Narrative reel",
    gradient: "from-[#191919] via-[#46341f] to-[#0b1020]",
    accent: "Would he be proud",
    link: "https://www.instagram.com/reel/DYbaQvvPSpf/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    cover: reel1Cover,
  },
  {
    title: "That men",
    type: "Concept edit",
    gradient: "from-[#2d1b16] via-[#6f563e] to-[#172338]",
    accent: "Time-bending",
    link: "https://www.instagram.com/reel/DYY1SXRv2mz/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    cover: reel2Cover,
  },
  {
    title: "Shadow study",
    type: "Mood reel",
    gradient: "from-[#050505] via-[#262626] to-[#111827]",
    accent: "Texture first",
    link: "https://www.instagram.com/reel/DYUv6f0Pirg/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    cover: reel3Cover,
  },
];

const services = [
  {
    icon: Film,
    title: "Short-form reels",
    description: "Punchy edits for Instagram and YouTube Shorts with pacing that keeps people watching.",
  },
  {
    icon: Layers3,
    title: "Cinematic edits",
    description: "Narrative cuts, atmosphere, text treatment, and transitions that make moments feel bigger.",
  },
  {
    icon: Sparkles,
    title: "Anime / fan edits",
    description: "Beat-matched AMVs, impact frames, overlays, and stylized sequences built for shareability.",
  },
];

const process = [
  {
    step: "01",
    title: "Send the brief",
    detail: "Share your clips, reference style, platform, and the feeling you want the edit to leave behind.",
  },
  {
    step: "02",
    title: "Shape the cut",
    detail: "I build the structure, timing, music sync, captions, effects, and visual rhythm.",
  },
  {
    step: "03",
    title: "Refine the finish",
    detail: "We polish color, typography, transitions, and final exports for the exact platform you need.",
  },
];



function SectionHeader({
  title,
  copy,
}: {
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  );
}

function Navigation() {
  return (
    <header className="site-header">
      <a href="#top" className="brand">
        elevatebyx
      </a>

      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}>
            {item}
          </a>
        ))}
      </nav>

      <Button asChild className="primary-button compact-button">
        <a href="#contact">Book an edit</a>
      </Button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          Editing that turns moments into momentum.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
        >
          I create short-form reels, cinematic edits, and stylized sequences for creators who want their
          videos to feel deliberate, memorable, and worth replaying.
        </motion.p>

        <motion.div
          className="hero-actions hero-actions-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: "easeOut" }}
        >
          <Button asChild className="primary-button">
            <a href="#work">View work</a>
          </Button>
          <Button asChild className="ghost-button">
            <a href="#contact">Book an edit</a>
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="hero-reel"
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      >
        <a 
          href="https://www.instagram.com/reel/DYY1SXRv2mz/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" 
          target="_blank" 
          rel="noreferrer" 
          className="reel-frame block no-underline text-current hover:opacity-90 transition-opacity"
        >
          <div className="reel-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="reel-poster">
            <span className="poster-word poster-word-top">that</span>
            <span className="poster-word poster-word-bottom">men</span>
            <button aria-label="Play featured reel" tabIndex={-1}>
              <Play />
            </button>
          </div>
          <div className="reel-meta">
            <div>
              <strong>Featured reel</strong>
              <span>Concept edit · 00:24</span>
            </div>
            <ArrowUpRight />
          </div>
        </a>
      </motion.div>
    </section>
  );
}

function ProjectCard({
  title,
  type,
  gradient,
  accent,
  link,
  cover,
}: (typeof projects)[number] & { link?: string; cover?: string }) {
  const content = (
    <>
      <div
        className={`project-visual bg-gradient-to-br ${gradient}`}
        style={
          cover
            ? {
                backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%), url(${cover})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <span>{accent}</span>
        <button aria-label={`Play ${title}`} tabIndex={-1}>
          <Play />
        </button>
      </div>
      <div className="project-meta">
        <div>
          <h3>{title}</h3>
          <p>{type}</p>
        </div>
        <ArrowUpRight />
      </div>
    </>
  );

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="project-card"
      >
        {content}
      </a>
    );
  }

  return <article className="project-card">{content}</article>;
}

function Work() {
  return (
    <section id="work" className="page-section">
      <SectionHeader
        title="Selected edits"
        copy="A mix of narrative reels, AMV-style cuts, and brand motion pieces built around rhythm, mood, and replay value."
      />

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="page-section split-section">
      <SectionHeader
        title="What I do"
        copy="Editing support for creators, personal brands, and pages that want stronger retention and a sharper visual voice."
      />

      <div className="service-list">
        {services.map(({ icon: Icon, title, description }) => (
          <article key={title} className="service-card">
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="page-section">
      <SectionHeader
        title="How I work"
        copy="Simple enough to move fast, structured enough to keep the final edit clean."
      />

      <div className="timeline">
        {process.map(({ step, title, detail }) => (
          <article key={step} className="timeline-item">
            <span>{step}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}



function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div>
        <Clapperboard />
        <h2>Let’s create something sharp.</h2>
        <p>
          Send your footage, references, and deadline. I’ll reply with the best edit direction, timeline, and scope.
        </p>
      </div>

      <div className="contact-actions">
        <a href="https://instagram.com/elevatebyx" target="_blank" rel="noreferrer">
          Instagram
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>elevatebyx</span>
      <span>© {new Date().getFullYear()} Video editor portfolio</span>
    </footer>
  );
}

function App() {
  return (
    <div className="app-shell">
      <Navigation />
      <main>
        <Hero />
        <Work />
        <Services />
        <Process />

        <Contact />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
